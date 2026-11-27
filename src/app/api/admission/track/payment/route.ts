import { NextResponse } from "next/server";
import { getConnectionConfig } from "@/lib/connection";

export async function POST(req: Request) {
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

  try {
    const payload = (await req.json()) as Record<string, unknown>;
    const backendRes = await fetch(
      `${config.apiBaseUrl}/admissions/track/payment`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          schoolId: config.schoolId,
        }),
        cache: "no-store",
      },
    );

    const json = await backendRes.json().catch(() => ({}));
    return NextResponse.json(json, { status: backendRes.status });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Failed to submit transaction ID",
      },
      { status: 502 },
    );
  }
}
