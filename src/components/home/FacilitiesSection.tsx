"use client";

import type { LucideIcon } from "lucide-react";
import { ShieldCheck } from "lucide-react";
import { useLanguage } from "@/providers/language-provider";

export interface FacilityItem {
  id: string;
  titleBn: string;
  titleEn: string;
  descriptionBn?: string;
  descriptionEn?: string;
  icon?: LucideIcon;
}

export function FacilitiesSection({
  facilities = [],
}: {
  facilities?: FacilityItem[];
}) {
  const { t, isBn } = useLanguage();

  if (facilities.length === 0) {
    return null;
  }

  return (
    <section className="py-12 md:py-16">
      <div className="container-common">
        <div className="mx-auto mb-8 max-w-2xl text-center md:mb-10">
          <span className="inline-flex items-center rounded-full border border-accent/35 bg-card px-3.5 py-1 text-xs font-medium text-primary sm:text-sm">
            {t("আমাদের সুযোগ-সুবিধা", "Our Facilities")}
          </span>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {t("আমাদের ", "Our ")}
            <span className="text-primary">
              {t("সুযোগ-সুবিধা", "Facilities")}
            </span>
          </h2>

          <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base">
            {t(
              "শিক্ষার্থীদের নিরাপদ, সুন্দর ও মানসম্মত শিক্ষার পরিবেশ নিশ্চিত করতে আমাদের আয়োজন।",
              "Arrangements designed to ensure a safe, welcoming, and quality learning environment for students.",
            )}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {facilities.map((facility) => {
            const Icon = facility.icon ?? ShieldCheck;
            return (
              <div
                key={facility.id}
                className="flex items-start gap-3.5 rounded-xl border border-border bg-card p-4"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-4.5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-foreground">
                    {isBn ? facility.titleBn : facility.titleEn}
                  </h3>
                  {(facility.descriptionBn || facility.descriptionEn) && (
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      {isBn
                        ? (facility.descriptionBn ?? facility.descriptionEn)
                        : (facility.descriptionEn ?? facility.descriptionBn)}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
