import crypto from "node:crypto";
import dns from "node:dns/promises";
import fs from "node:fs";
import net from "node:net";
import path from "node:path";

export interface LandingConnectionConfig {
  apiBaseUrl: string;
  schoolId: number;
  connectionKey: string;
}

const DATA_DIR = path.join(process.cwd(), ".data");
const CONFIG_FILE = path.join(DATA_DIR, "connection.json");

let memoryFallback: LandingConnectionConfig | null = null;

export interface BackendHandshakeData {
  connected: boolean;
  school: {
    id: number;
    name: string;
    code: string;
    logo: string | null;
    phone: string | null;
    email: string | null;
    address: string | null;
  };
  admissionFee: number;
  hasOnlineAdmission: boolean;
  paymentMethods: {
    bkashNumber: string | null;
    bkashType?: string;
    nagadNumber: string | null;
    nagadType?: string;
    rocketNumber: string | null;
    rocketType?: string;
    instruction: string | null;
  };
}

const HANDSHAKE_CACHE_TTL_MS = 60 * 1000;
let handshakeCache: {
  cacheKey: string;
  data: BackendHandshakeData;
  expiresAt: number;
} | null = null;

export function invalidateHandshakeCache(): void {
  handshakeCache = null;
}

export const ADMIN_SESSION_COOKIE = "landing_admin_session";

// Random per-process ephemeral secret so unpaired deployments never rely on a static secret
const EPHEMERAL_FALLBACK_SECRET = crypto.randomBytes(32).toString("hex");

function normalizeApiBaseUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed);
    const cleanPath = parsed.pathname.replace(/\/+$/, "");
    const base = `${parsed.origin}${cleanPath}`;
    return base.endsWith("/api/v1") ? base : `${base}/api/v1`;
  } catch {
    const clean = trimmed.split(/[?#]/)[0]?.replace(/\/+$/, "") ?? "";
    if (!clean) return "";
    return clean.endsWith("/api/v1") ? clean : `${clean}/api/v1`;
  }
}

function isRestrictedIpAddress(ip: string, allowLocalDev: boolean): boolean {
  const normalized = ip.toLowerCase().replace(/^\[|\]$/g, "");

  // IPv4-mapped IPv6 (e.g. ::ffff:127.0.0.1 or ::ffff:7f00:1)
  if (normalized.startsWith("::ffff:")) {
    const mapped = normalized.slice(7);
    if (net.isIPv4(mapped)) {
      return isRestrictedIpAddress(mapped, allowLocalDev);
    }
    const hexMatch = /^([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(mapped);
    if (hexMatch) {
      const hi = Number.parseInt(hexMatch[1], 16);
      const lo = Number.parseInt(hexMatch[2], 16);
      const ipv4 = `${(hi >> 8) & 255}.${hi & 255}.${(lo >> 8) & 255}.${lo & 255}`;
      return isRestrictedIpAddress(ipv4, allowLocalDev);
    }
    return true;
  }

  if (normalized === "::" || normalized === "0:0:0:0:0:0:0:0") {
    return true;
  }

  if (normalized === "::1" || normalized === "0:0:0:0:0:0:0:1") {
    return !allowLocalDev;
  }

  // IPv4 private / loopback / link-local / CGNAT / unspecified ranges
  const ipv4Match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(
    normalized,
  );
  if (ipv4Match) {
    const [a, b] = [Number(ipv4Match[1]), Number(ipv4Match[2])];
    if (a === 127) return !allowLocalDev;
    if (a === 0) return true; // 0.0.0.0/8
    if (a === 10) return true; // 10.0.0.0/8
    if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12
    if (a === 192 && b === 168) return true; // 192.168.0.0/16
    if (a === 169 && b === 254) return true; // 169.254.0.0/16 (cloud metadata)
    if (a === 100 && b >= 64 && b <= 127) return true; // 100.64.0.0/10
    if (a >= 224) return true; // multicast / reserved
    return false;
  }

  // IPv6 unique-local (fc00::/7), link-local (fe80::/10), multicast (ff00::/8)
  if (
    normalized.startsWith("fc") ||
    normalized.startsWith("fd") ||
    normalized.startsWith("fe8") ||
    normalized.startsWith("fe9") ||
    normalized.startsWith("fea") ||
    normalized.startsWith("feb") ||
    normalized.startsWith("ff")
  ) {
    return true;
  }

  return false;
}

function isPrivateOrRestrictedHost(hostname: string, allowLocalDev: boolean): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");

  if (
    host === "metadata.google.internal" ||
    host === "metadata" ||
    host.endsWith(".internal") ||
    host.endsWith(".local") ||
    host === "0.0.0.0" ||
    host === "::"
  ) {
    return true;
  }

  if (host === "localhost") {
    return !allowLocalDev;
  }

  if (net.isIP(host)) {
    return isRestrictedIpAddress(host, allowLocalDev);
  }

  return false;
}

function getAllowedBackendOrigins(): Set<string> {
  const raw = process.env.ALLOWED_BACKEND_ORIGINS ?? "";
  const origins = new Set<string>();
  for (const entry of raw.split(",")) {
    const trimmed = entry.trim();
    if (!trimmed) continue;
    try {
      const parsed = new URL(trimmed);
      origins.add(parsed.origin.toLowerCase());
    } catch {
      // Ignore malformed env entries
    }
  }
  return origins;
}

export function hasEnvAdminCredentials(): boolean {
  return Boolean(
    process.env.LANDING_ADMIN_EMAIL?.trim() &&
      process.env.LANDING_ADMIN_PASSWORD,
  );
}

export function hasLandingSetupToken(): boolean {
  return Boolean(process.env.LANDING_SETUP_TOKEN?.trim());
}

export function verifyLandingSetupToken(provided: string | undefined): boolean {
  const configured = process.env.LANDING_SETUP_TOKEN?.trim();
  if (!configured || !provided?.trim()) return false;
  const hashA = crypto.createHash("sha256").update(provided.trim()).digest();
  const hashB = crypto.createHash("sha256").update(configured).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export async function validateBackendApiUrl(
  raw: string,
): Promise<{ ok: true; apiBaseUrl: string } | { ok: false; message: string }> {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, message: "Backend API URL is required" };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { ok: false, message: "Backend API URL must be a valid URL" };
  }

  const isProd = process.env.NODE_ENV === "production";
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return {
      ok: false,
      message: "Backend API URL must use https:// (or http://localhost in dev)",
    };
  }
  if (isProd && parsed.protocol !== "https:") {
    return {
      ok: false,
      message: "Backend API URL must use https:// in production",
    };
  }
  if (parsed.username || parsed.password) {
    return {
      ok: false,
      message: "Backend API URL must not include embedded credentials",
    };
  }

  const allowedOrigins = getAllowedBackendOrigins();
  if (
    allowedOrigins.size > 0 &&
    !allowedOrigins.has(parsed.origin.toLowerCase())
  ) {
    return {
      ok: false,
      message: "Backend API URL origin is not in the allowed backend origins list",
    };
  }

  if (isPrivateOrRestrictedHost(parsed.hostname, !isProd)) {
    return {
      ok: false,
      message: "Backend API URL cannot target private or restricted network hosts",
    };
  }

  // Resolve DNS to prevent DNS-rebinding / nip.io SSRF to private/metadata IPs
  const cleanHost = parsed.hostname.replace(/^\[|\]$/g, "");
  if (!net.isIP(cleanHost)) {
    try {
      const addresses = await dns.lookup(cleanHost, { all: true });
      if (addresses.length === 0) {
        return {
          ok: false,
          message: "Backend API hostname could not be resolved",
        };
      }
      for (const addr of addresses) {
        if (isRestrictedIpAddress(addr.address, !isProd)) {
          return {
            ok: false,
            message:
              "Backend API URL cannot resolve to private or restricted IP addresses",
          };
        }
      }
    } catch {
      return {
        ok: false,
        message: "Backend API hostname could not be resolved",
      };
    }
  }

  return { ok: true, apiBaseUrl: normalizeApiBaseUrl(parsed.toString()) };
}

// Lightweight per-IP in-memory rate limiter for landing Next.js proxy routes
const proxyRateStore = new Map<string, { count: number; resetAt: number }>();
let lastProxySweepAt = 0;

export function checkProxyRateLimit(
  req: Request,
  options: { keyPrefix: string; windowMs: number; max: number },
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  if (now - lastProxySweepAt > 60_000 || proxyRateStore.size > 5000) {
    lastProxySweepAt = now;
    for (const [k, v] of proxyRateStore.entries()) {
      if (v.resetAt <= now) proxyRateStore.delete(k);
    }
  }

  const forwarded = req.headers.get("x-forwarded-for");
  const realIp = req.headers.get("x-real-ip");
  const ip =
    forwarded?.split(",")[0]?.trim() || realIp?.trim() || "unknown";
  const key = `${options.keyPrefix}:${ip}`;
  const entry = proxyRateStore.get(key);

  if (!entry || entry.resetAt <= now) {
    proxyRateStore.set(key, { count: 1, resetAt: now + options.windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  entry.count += 1;
  if (entry.count > options.max) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }
  return { allowed: true, retryAfterSec: 0 };
}

function getEnvDefaultConfig(): LandingConnectionConfig | null {
  const apiBaseUrl = normalizeApiBaseUrl(
    process.env.BACKEND_API_URL || process.env.NEXT_PUBLIC_API_URL || "",
  );
  const schoolId = Number(
    process.env.SCHOOL_ID || process.env.NEXT_PUBLIC_SCHOOL_ID || "0",
  );
  const connectionKey = (process.env.WEBSITE_CONNECTION_KEY || "").trim();

  if (apiBaseUrl && Number.isInteger(schoolId) && schoolId > 0 && connectionKey) {
    return { apiBaseUrl, schoolId, connectionKey };
  }
  return null;
}

export function getConnectionConfig(): LandingConnectionConfig | null {
  if (memoryFallback) return memoryFallback;

  try {
    if (fs.existsSync(CONFIG_FILE)) {
      const raw = fs.readFileSync(CONFIG_FILE, "utf-8");
      const parsed = JSON.parse(raw) as Partial<LandingConnectionConfig>;
      if (
        typeof parsed.apiBaseUrl === "string" &&
        parsed.apiBaseUrl.trim() &&
        typeof parsed.schoolId === "number" &&
        parsed.schoolId > 0 &&
        typeof parsed.connectionKey === "string" &&
        parsed.connectionKey.trim()
      ) {
        const cfg: LandingConnectionConfig = {
          apiBaseUrl: normalizeApiBaseUrl(parsed.apiBaseUrl),
          schoolId: parsed.schoolId,
          connectionKey: parsed.connectionKey.trim(),
        };
        memoryFallback = cfg;
        return cfg;
      }
    }
  } catch {
    // Ignore file read errors and fall back to env
  }

  return getEnvDefaultConfig();
}

export function saveConnectionConfig(
  input: LandingConnectionConfig,
): { persistedToDisk: boolean; config: LandingConnectionConfig } {
  const config: LandingConnectionConfig = {
    apiBaseUrl: normalizeApiBaseUrl(input.apiBaseUrl),
    schoolId: Number(input.schoolId),
    connectionKey: input.connectionKey.trim(),
  };

  memoryFallback = config;
  invalidateHandshakeCache();

  try {
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2), {
      encoding: "utf-8",
      mode: 0o600,
    });
    return { persistedToDisk: true, config };
  } catch {
    // Read-only filesystem (e.g. serverless) — keep in memory
    return { persistedToDisk: false, config };
  }
}

function getSessionSecret(): string {
  const cfg = getConnectionConfig();
  return (
    process.env.LANDING_SESSION_SECRET ||
    cfg?.connectionKey ||
    EPHEMERAL_FALLBACK_SECRET
  );
}

export interface AdminSessionPayload {
  email: string;
  schoolId: number;
  exp: number;
}

export function createAdminSessionToken(payload: {
  email: string;
  schoolId: number;
}): string {
  const data: AdminSessionPayload = {
    email: payload.email,
    schoolId: payload.schoolId,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(data), "utf-8").toString(
    "base64url",
  );
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifyAdminSessionToken(
  token: string | undefined,
): AdminSessionPayload | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");

  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf-8"),
    ) as AdminSessionPayload;
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function verifyBackendHandshake(
  config: LandingConnectionConfig,
): Promise<BackendHandshakeData> {
  const res = await fetch(`${config.apiBaseUrl}/public/website/verify-connection`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      schoolId: config.schoolId,
      connectionKey: config.connectionKey,
    }),
    cache: "no-store",
    redirect: "error",
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json?.message || "Failed to verify backend connection");
  }
  return json.data as BackendHandshakeData;
}

export async function getCachedBackendHandshake(
  config: LandingConnectionConfig,
  options?: { bypassCache?: boolean },
): Promise<BackendHandshakeData> {
  const cacheKey = `${config.apiBaseUrl}|${config.schoolId}|${config.connectionKey}`;
  const now = Date.now();

  if (
    !options?.bypassCache &&
    handshakeCache &&
    handshakeCache.cacheKey === cacheKey &&
    handshakeCache.expiresAt > now
  ) {
    return handshakeCache.data;
  }

  const data = await verifyBackendHandshake(config);
  handshakeCache = {
    cacheKey,
    data,
    expiresAt: now + HANDSHAKE_CACHE_TTL_MS,
  };
  return data;
}
