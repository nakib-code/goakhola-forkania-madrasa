import { NextResponse } from "next/server";
import { checkProxyRateLimit, getConnectionConfig } from "@/lib/connection";

export async function POST(req: Request) {
  const limit = checkProxyRateLimit(req, {
    keyPrefix: "landing-admission-track-payment",
    windowMs: 15 * 60 * 1000,
    max: 30,
  });
  if (!limit.allowed) {
    return NextResponse.json(
      {
        success: false,
        message: "Too many payment requests. Please try again later.",
      },
      { status: 429 },
    );
  }

  const config = getConnectionConfig();
  if (!config) {
    return NextResponse.json(
      {
        success: false,
        message: "School management backend is not connected yet.",
      },
      { status: 503 },
    );
  }

  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON request body" },
      { status: 400 },
    );
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return NextResponse.json(
      { success: false, message: "Request body must be a JSON object" },
      { status: 400 },
    );
  }

  try {
    const backendRes = await fetch(
      `${config.apiBaseUrl}/admissions/track/payment`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(payload as Record<string, unknown>),
          schoolId: config.schoolId,
        }),
        cache: "no-store",
        redirect: "error",
      },
    );

    const json = await backendRes.json().catch(() => ({}));
    return NextResponse.json(json, { status: backendRes.status });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to submit transaction ID. Please try again later.",
      },
      { status: 502 },
    );
  }
}
