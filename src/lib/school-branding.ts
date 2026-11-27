import { getConnectionConfig, verifyBackendHandshake } from "@/lib/connection";

export interface SchoolBranding {
  name: string;
  code: string | null;
  logo: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  connected: boolean;
}

export const DEFAULT_SCHOOL_BRANDING: SchoolBranding = {
  name: "মাদরাসা পোর্টাল",
  code: null,
  logo: null,
  phone: null,
  email: null,
  address: null,
  connected: false,
};

export async function getSchoolBranding(): Promise<SchoolBranding> {
  const config = getConnectionConfig();
  if (!config) {
    return DEFAULT_SCHOOL_BRANDING;
  }

  try {
    const verified = await verifyBackendHandshake(config);
    return {
      name: verified.school.name || DEFAULT_SCHOOL_BRANDING.name,
      code: verified.school.code ?? null,
      logo: verified.school.logo ?? null,
      phone: verified.school.phone ?? null,
      email: verified.school.email ?? null,
      address: verified.school.address ?? null,
      connected: true,
    };
  } catch {
    return DEFAULT_SCHOOL_BRANDING;
  }
}
