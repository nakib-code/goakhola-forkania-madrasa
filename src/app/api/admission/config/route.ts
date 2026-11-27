import { NextResponse } from "next/server";
import {
  getCachedBackendHandshake,
  getConnectionConfig,
} from "@/lib/connection";

export async function GET(req: Request) {
  const config = getConnectionConfig();
  if (!config) {
    return NextResponse.json(
      {
        success: false,
        connected: false,
        message: "School management backend is not connected yet.",
      },
      { status: 503 },
    );
  }

  try {
    const url = new URL(req.url);
    const classId = url.searchParams.get("classId");

    if (classId) {
      const secRes = await fetch(
        `${config.apiBaseUrl}/public/schools/${config.schoolId}/sections/active?classId=${encodeURIComponent(classId)}`,
        { cache: "no-store" },
      );
      const secJson = await secRes.json().catch(() => ({}));
      return NextResponse.json({
        success: true,
        data: { sections: Array.isArray(secJson?.data) ? secJson.data : [] },
      });
    }

    const [verified, classesRes] = await Promise.all([
      getCachedBackendHandshake(config),
      fetch(
        `${config.apiBaseUrl}/public/schools/${config.schoolId}/classes/active`,
        { cache: "no-store" },
      ),
    ]);

    const classesJson = await classesRes.json().catch(() => ({}));

    return NextResponse.json({
      success: true,
      data: {
        connected: true,
        school: verified.school,
        admissionFee: verified.admissionFee,
        hasOnlineAdmission: verified.hasOnlineAdmission,
        paymentMethods: verified.paymentMethods,
        classes: Array.isArray(classesJson?.data) ? classesJson.data : [],
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        connected: false,
        message:
          error instanceof Error
            ? error.message
            : "Failed to load admission configuration",
      },
      { status: 502 },
    );
  }
}
