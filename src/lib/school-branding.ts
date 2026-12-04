import { cache } from "react";
import {
  getCachedBackendHandshake,
  getConnectionConfig,
  invalidateHandshakeCache,
} from "@/lib/connection";

export interface SchoolBranding {
  name: string;
  nameEn?: string;
  code: string | null;
  logo: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  connected: boolean;
}

export const DEFAULT_SCHOOL_BRANDING: SchoolBranding = {
  name: "মাদরাসা পোর্টাল",
  nameEn: "Madrasa Portal",
  code: null,
  logo: null,
  phone: null,
  email: null,
  address: null,
  connected: false,
};

export function invalidateSchoolBrandingCache(): void {
  invalidateHandshakeCache();
}

export const getSchoolBranding = cache(async (): Promise<SchoolBranding> => {
  const config = getConnectionConfig();
  if (!config) {
    return DEFAULT_SCHOOL_BRANDING;
  }

  try {
    const verified = await getCachedBackendHandshake(config);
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
});
