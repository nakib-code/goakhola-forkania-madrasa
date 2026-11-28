import crypto from "node:crypto";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  checkProxyRateLimit,
  createAdminSessionToken,
  getConnectionConfig,
  invalidateHandshakeCache,
  saveConnectionConfig,
} from "@/lib/connection";

function timingSafeStringEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash("sha256").update(a).digest();
  const hashB = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export async function POST(req: Request) {
  const limit = checkProxyRateLimit(req, {
    keyPrefix: "landing-admin-login",
    windowMs: 15 * 60 * 1000,
    max: 30,
  });
  if (!limit.allowed) {
    return NextResponse.json(
      {
        success: false,
        message: "Too many login attempts. Please try again later.",
      },
      { status: 429 },
    );
  }

  try {
    const body = (await req.json().catch(() => ({}))) as {
      email?: string;
      password?: string;
      connectionKey?: string;
    };

    const email = String(body.email ?? "").trim();
    const password = String(body.password ?? "");
    const providedConnectionKey = String(body.connectionKey ?? "").trim();

    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: "Email and password are required" },
        { status: 400 },
      );
    }

    const config = getConnectionConfig();

    // If connected to management backend, validate against management-controlled credentials
    if (config) {
      const effectiveConnectionKey =
        providedConnectionKey || config.connectionKey;

      const backendRes = await fetch(
        `${config.apiBaseUrl}/public/website/admin-login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            schoolId: config.schoolId,
            connectionKey: effectiveConnectionKey,
            email,
            password,
          }),
          cache: "no-store",
          redirect: "error",
        },
      );

      const json = await backendRes.json().catch(() => ({}));
      if (!backendRes.ok) {
        return NextResponse.json(
          {
            success: false,
            message: json?.message || "Invalid email or password",
          },
          { status: backendRes.status || 401 },
        );
      }

      // If the admin supplied a newly rotated connection key and authenticated,
      // persist the updated key and refresh cached branding before issuing the session cookie.
      if (
        providedConnectionKey &&
        providedConnectionKey !== config.connectionKey
      ) {
        saveConnectionConfig({
          ...config,
          connectionKey: providedConnectionKey,
        });
        invalidateHandshakeCache();
        revalidatePath("/", "layout");
      }

      const token = createAdminSessionToken({
        email: json?.data?.email || email,
        schoolId: config.schoolId,
      });

      const res = NextResponse.json({
        success: true,
        data: {
          authenticated: true,
          email: json?.data?.email || email,
          school: json?.data?.school ?? null,
        },
      });

      res.cookies.set(ADMIN_SESSION_COOKIE, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 7 * 24 * 60 * 60,
      });

      return res;
    }

    // Fallback before initial pairing: optional LANDING_ADMIN_EMAIL / LANDING_ADMIN_PASSWORD env vars
    const envEmail = process.env.LANDING_ADMIN_EMAIL?.trim().toLowerCase();
    const envPassword = process.env.LANDING_ADMIN_PASSWORD;

    if (
      envEmail &&
      envPassword &&
      timingSafeStringEqual(email.toLowerCase(), envEmail) &&
      timingSafeStringEqual(password, envPassword)
    ) {
      const token = createAdminSessionToken({ email: envEmail, schoolId: 0 });
      const res = NextResponse.json({
        success: true,
        data: { authenticated: true, email: envEmail, school: null },
      });
      res.cookies.set(ADMIN_SESSION_COOKIE, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 7 * 24 * 60 * 60,
      });
      return res;
    }

    return NextResponse.json(
      {
        success: false,
        message:
          "Website is not paired yet. Complete initial connection setup using your Backend API URL, School ID, and Connection Key.",
      },
      { status: 401 },
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to sign in. Please try again later.",
      },
      { status: 500 },
    );
  }
}
