"use client";

import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { contactSectionData } from "@/data/home";
import type { SchoolBranding } from "@/lib/school-branding";
import { useLanguage } from "@/providers/language-provider";

export function ContactSection({ branding }: { branding: SchoolBranding }) {
  const { t, isBn } = useLanguage();
  const schoolName = isBn ? branding.name : (branding.nameEn ?? branding.name);

  const items = [
    branding.address
      ? {
          id: "address",
          title: t("ঠিকানা", "Address"),
          value: branding.address,
          href: null,
          icon: MapPin,
        }
      : null,
    branding.phone
      ? {
          id: "phone",
          title: t("ফোন", "Phone"),
          value: branding.phone,
          href: `tel:${branding.phone}`,
          icon: Phone,
        }
      : null,
    branding.email
      ? {
          id: "email",
          title: t("ইমেইল", "Email"),
          value: branding.email,
          href: `mailto:${branding.email}`,
          icon: Mail,
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <section className="section-common">
      <div className="container-common">
        {/* Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary sm:px-4 sm:py-1.5 sm:text-sm">
            {t(contactSectionData.badge, "Contact")}
          </span>

          <h2 className="mt-3 text-2xl font-bold tracking-tight sm:mt-4 sm:text-3xl lg:text-4xl">
            {t(contactSectionData.title, "Get in Touch")}{" "}
            <span className="text-primary">
              {t(contactSectionData.highlightedTitle, "With Us")}
            </span>
          </h2>

          <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            {t(
              contactSectionData.description,
              "Reach out to us for admissions, academic programs, or any general inquiries.",
            )}
          </p>
        </div>

        {/* Content */}
        <div className="mx-auto max-w-3xl space-y-4">
          {items.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {items.map((item) => {
                const Icon = item.icon;
                const inner = (
                  <>
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-muted-foreground">
                        {item.title}
                      </p>
                      <p className="mt-1 break-words text-sm font-medium leading-6 sm:text-base">
                        {item.value}
                      </p>
                    </div>
                  </>
                );

                return item.href ? (
                  <a
                    key={item.id}
                    href={item.href}
                    className="flex items-start gap-4 rounded-2xl border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    {inner}
                  </a>
                ) : (
                  <div
                    key={item.id}
                    className="flex items-start gap-4 rounded-2xl border bg-card p-5 sm:col-span-2"
                  >
                    {inner}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border bg-card p-6 text-center text-sm text-muted-foreground">
              {t(
                `${schoolName}-এর যোগাযোগের ঠিকানা, ফোন ও ইমেইল স্কুল ম্যানেজমেন্ট ড্যাশবোর্ডের Settings → General & Branding থেকে হালনাগাদ করলে এখানে স্বয়ংক্রিয়ভাবে প্রদর্শিত হবে।`,
                `Contact address, phone, and email for ${schoolName} will appear here automatically once updated in School Management Dashboard → Settings → General & Branding.`,
              )}
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-3 pt-4">
            <Link
              href="/admission/apply"
              className="button-common button-primary"
            >
              {t("ভর্তি আবেদন করুন", "Apply for Admission")}
              <ArrowRight className="ml-2 size-4" />
            </Link>
            <Link
              href="/admission/track"
              className="button-common button-outline"
            >
              {t("আবেদন ট্র্যাক করুন", "Track Application")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
