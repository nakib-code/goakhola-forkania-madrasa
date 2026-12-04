"use client";

import { Building2, Hash, MapPin, Phone } from "lucide-react";
import type { SchoolBranding } from "@/lib/school-branding";
import { useLanguage } from "@/providers/language-provider";

export function InstitutionGlanceStrip({
  branding,
}: {
  branding: SchoolBranding;
}) {
  const { t, isBn } = useLanguage();
  const schoolName = isBn ? branding.name : (branding.nameEn ?? branding.name);

  const items = [
    {
      id: "institution",
      icon: Building2,
      label: t("প্রতিষ্ঠান", "Institution"),
      value: schoolName,
    },
    branding.code
      ? {
          id: "code",
          icon: Hash,
          label: t("প্রতিষ্ঠান কোড", "Institution Code"),
          value: branding.code,
        }
      : null,
    branding.address
      ? {
          id: "address",
          icon: MapPin,
          label: t("অবস্থান", "Location"),
          value: branding.address,
        }
      : null,
    branding.phone
      ? {
          id: "phone",
          icon: Phone,
          label: t("যোগাযোগ", "Phone"),
          value: branding.phone,
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <section
      aria-label={t("এক নজরে প্রতিষ্ঠান", "Institution at a Glance")}
      className="border-y border-border/70 bg-card"
    >
      <div className="container-common py-5 sm:py-6">
        <div
          className={`grid gap-4 sm:grid-cols-2 ${
            items.length >= 4
              ? "lg:grid-cols-4"
              : items.length === 3
                ? "lg:grid-cols-3"
                : "lg:grid-cols-2"
          }`}
        >
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="flex items-center gap-3.5 rounded-xl border border-border/60 bg-background/60 px-4 py-3"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-4.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    {item.label}
                  </p>
                  <p className="truncate text-sm font-semibold text-foreground">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
