import { NextResponse } from "next/server";
import {
  checkProxyRateLimit,
  getCachedBackendHandshake,
  getConnectionConfig,
} from "@/lib/connection";

export async function GET(req: Request) {
  const limit = checkProxyRateLimit(req, {
    keyPrefix: "landing-admission-config",
    windowMs: 15 * 60 * 1000,
    max: 180,
  });
  if (!limit.allowed) {
    return NextResponse.json(
      {
        success: false,
        connected: false,
        message: "Too many requests. Please try again shortly.",
      },
      { status: 429 },
    );
  }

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
      const parsedClassId = Number(classId);
      if (!Number.isInteger(parsedClassId) || parsedClassId <= 0) {
        return NextResponse.json(
          { success: false, message: "Invalid class ID" },
          { status: 400 },
        );
      }

      const secRes = await fetch(
        `${config.apiBaseUrl}/public/schools/${config.schoolId}/sections/active?classId=${encodeURIComponent(String(parsedClassId))}`,
        { cache: "no-store", redirect: "error" },
      );
      const secJson = await secRes.json().catch(() => ({}));
      if (!secRes.ok) {
        return NextResponse.json(
          {
            success: false,
            message: secJson?.message || "Failed to load sections",
          },
          { status: secRes.status },
        );
      }
      return NextResponse.json({
        success: true,
        data: { sections: Array.isArray(secJson?.data) ? secJson.data : [] },
      });
    }

    const [verified, classesRes] = await Promise.all([
      getCachedBackendHandshake(config),
      fetch(
        `${config.apiBaseUrl}/public/schools/${config.schoolId}/classes/active`,
        { cache: "no-store", redirect: "error" },
      ),
    ]);

    const classesJson = await classesRes.json().catch(() => ({}));
    if (!classesRes.ok && verified.hasOnlineAdmission) {
      return NextResponse.json(
        {
          success: false,
          connected: true,
          message: classesJson?.message || "Failed to load active classes",
        },
        { status: classesRes.status },
      );
    }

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
  } catch {
    return NextResponse.json(
      {
        success: false,
        connected: false,
        message: "Failed to load admission configuration. Please try again later.",
      },
      { status: 502 },
    );
  }
}
