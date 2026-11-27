import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  createAdminSessionToken,
  getConnectionConfig,
  invalidateHandshakeCache,
  saveConnectionConfig,
} from "@/lib/connection";

export async function POST(req: Request) {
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
      email.toLowerCase() === envEmail &&
      password === envPassword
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
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error ? error.message : "Failed to sign in",
      },
      { status: 500 },
    );
  }
}
