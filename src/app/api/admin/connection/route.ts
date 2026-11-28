import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  createAdminSessionToken,
  getConnectionConfig,
  invalidateHandshakeCache,
  saveConnectionConfig,
  validateBackendApiUrl,
  verifyAdminSessionToken,
  verifyBackendHandshake,
} from "@/lib/connection";

export async function GET() {
  const cookieStore = await cookies();
  const session = verifyAdminSessionToken(
    cookieStore.get(ADMIN_SESSION_COOKIE)?.value,
  );
  const config = getConnectionConfig();

  if (!config) {
    return NextResponse.json({
      success: true,
      data: {
        authenticated: Boolean(session),
        email: session?.email ?? null,
        paired: false,
        connection: null,
        live: null,
      },
    });
  }

  let live: {
    school: { id: number; name: string; code: string; logo: string | null };
    admissionFee: number;
    hasOnlineAdmission: boolean;
    activeClassesCount: number;
  } | null = null;

  if (session) {
    try {
      const verified = await verifyBackendHandshake(config);
      const classesRes = await fetch(
        `${config.apiBaseUrl}/public/schools/${config.schoolId}/classes/active`,
        { cache: "no-store", redirect: "error" },
      );
      const classesJson = await classesRes.json().catch(() => ({}));
      const activeClassesCount = Array.isArray(classesJson?.data)
        ? classesJson.data.length
        : 0;

      live = {
        school: verified.school,
        admissionFee: verified.admissionFee,
        hasOnlineAdmission: verified.hasOnlineAdmission,
        activeClassesCount,
      };
    } catch {
      live = null;
    }
  }

  return NextResponse.json({
    success: true,
    data: {
      authenticated: Boolean(session),
      email: session?.email ?? null,
      paired: true,
      connection: session
        ? {
            apiBaseUrl: config.apiBaseUrl,
            schoolId: config.schoolId,
            hasConnectionKey: true,
            keyPreview: `...${config.connectionKey.slice(-4)}`,
          }
        : null,
      live,
    },
  });
}

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const session = verifyAdminSessionToken(
      cookieStore.get(ADMIN_SESSION_COOKIE)?.value,
    );
    const existing = getConnectionConfig();
    const hasEnvAdminAuth = Boolean(
      process.env.LANDING_ADMIN_EMAIL?.trim() &&
        process.env.LANDING_ADMIN_PASSWORD,
    );

    // Require an authenticated admin session once paired OR when env admin credentials are configured
    if ((existing || hasEnvAdminAuth) && !session) {
      return NextResponse.json(
        { success: false, message: "Authentication required" },
        { status: 401 },
      );
    }

    const body = (await req.json().catch(() => ({}))) as {
      apiBaseUrl?: string;
      schoolId?: number | string;
      connectionKey?: string;
    };

    const apiBaseUrl = String(body.apiBaseUrl ?? "").trim();
    const schoolId = Number(body.schoolId);

    if (!apiBaseUrl || !Number.isInteger(schoolId) || schoolId <= 0) {
      return NextResponse.json(
        { success: false, message: "Valid Backend API URL and School ID are required" },
        { status: 400 },
      );
    }

    const validatedUrl = await validateBackendApiUrl(apiBaseUrl);
    if (!validatedUrl.ok) {
      return NextResponse.json(
        { success: false, message: validatedUrl.message },
        { status: 400 },
      );
    }

    const providedKey = String(body.connectionKey ?? "").trim();
    const isSameBackendUrl =
      existing && existing.apiBaseUrl === validatedUrl.apiBaseUrl;
    // Never reuse the stored connection key when pointing to a different Backend API URL
    const connectionKey =
      providedKey || (isSameBackendUrl ? existing.connectionKey : "");

    if (!connectionKey) {
      return NextResponse.json(
        {
          success: false,
          message:
            existing && !isSameBackendUrl
              ? "Please re-enter the Website Connection Key when changing the Backend API URL"
              : "Website Connection Key is required",
        },
        { status: 400 },
      );
    }

    const candidate = {
      apiBaseUrl: validatedUrl.apiBaseUrl,
      schoolId,
      connectionKey,
    };

    const verified = await verifyBackendHandshake(candidate);
    const saved = saveConnectionConfig(candidate);
    invalidateHandshakeCache();
    revalidatePath("/", "layout");

    const classesRes = await fetch(
      `${saved.config.apiBaseUrl}/public/schools/${saved.config.schoolId}/classes/active`,
      { cache: "no-store", redirect: "error" },
    );
    const classesJson = await classesRes.json().catch(() => ({}));
    const activeClassesCount = Array.isArray(classesJson?.data)
      ? classesJson.data.length
      : 0;

    const res = NextResponse.json({
      success: true,
      message: saved.persistedToDisk
        ? "Connected and saved successfully"
        : "Connected successfully (in-memory; configure env vars for serverless persistence)",
      data: {
        persistedToDisk: saved.persistedToDisk,
        connection: {
          apiBaseUrl: saved.config.apiBaseUrl,
          schoolId: saved.config.schoolId,
          hasConnectionKey: true,
          keyPreview: `...${saved.config.connectionKey.slice(-4)}`,
        },
        live: {
          school: verified.school,
          admissionFee: verified.admissionFee,
          hasOnlineAdmission: verified.hasOnlineAdmission,
          activeClassesCount,
        },
      },
    });

    // Always re-sign and set the admin session cookie with the latest secret/config
    // so rotating the connection key never logs out an already-authenticated admin.
    const token = createAdminSessionToken({
      email:
        session?.email ||
        verified.school.email ||
        `admin@school-${schoolId}`,
      schoolId,
    });
    res.cookies.set(ADMIN_SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });

    return res;
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error ? error.message : "Failed to verify connection",
      },
      { status: 400 },
    );
  }
}
