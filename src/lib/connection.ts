import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export interface LandingConnectionConfig {
  apiBaseUrl: string;
  schoolId: number;
  connectionKey: string;
}

const DATA_DIR = path.join(process.cwd(), ".data");
const CONFIG_FILE = path.join(DATA_DIR, "connection.json");

let memoryFallback: LandingConnectionConfig | null = null;

export const ADMIN_SESSION_COOKIE = "landing_admin_session";

function normalizeApiBaseUrl(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (!trimmed) return "";
  return trimmed.endsWith("/api/v1") ? trimmed : `${trimmed}/api/v1`;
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

  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2), "utf-8");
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
    "madrasaos-landing-default-secret"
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

export async function verifyBackendHandshake(config: LandingConnectionConfig) {
  const res = await fetch(`${config.apiBaseUrl}/public/website/verify-connection`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      schoolId: config.schoolId,
      connectionKey: config.connectionKey,
    }),
    cache: "no-store",
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json?.message || "Failed to verify backend connection");
  }
  return json.data as {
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
      nagadNumber: string | null;
      rocketNumber: string | null;
      instruction: string | null;
    };
  };
}
