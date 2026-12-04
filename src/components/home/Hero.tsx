"use client";

import { ArrowRight, BookOpen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { heroData } from "@/data/home";
import type { SchoolBranding } from "@/lib/school-branding";
import { useLanguage } from "@/providers/language-provider";

export function Hero({ branding }: { branding: SchoolBranding }) {
  const { t, isBn } = useLanguage();
  const schoolName = isBn ? branding.name : (branding.nameEn ?? branding.name);

  return (
    <section className="bg-background py-10 md:py-14 lg:py-20">
      <div className="container-common">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Left Editorial Content */}
          <div className="text-center md:col-span-6 md:text-left">
            <p className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-card px-3.5 py-1 text-xs font-medium text-primary sm:text-sm">
              <span className="size-1.5 rounded-full bg-accent" />
              {t(heroData.badge, "Admissions Open for 2026 Academic Year")}
            </p>

            <h1 className="mt-4 text-3xl font-bold leading-[1.25] tracking-tight text-foreground sm:text-4xl lg:text-[3.1rem]">
              {t(heroData.title, "Blending Islamic & Modern Education")}
              <span className="mt-1.5 block text-primary">
                {t(
                  heroData.highlightedTitle,
                  "Shaping an Enlightened Generation",
                )}
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted-foreground md:mx-0 lg:text-lg lg:leading-8">
              {t(
                heroData.description,
                "Alongside Quran and Sunnah, prepare your child with modern knowledge, strong ethics, and humane values for a bright future.",
              )}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
              <Link
                href="/admission/apply"
                className="button-common button-primary shadow-xs"
              >
                {t("ভর্তি আবেদন করুন", "Apply for Admission")}
                <ArrowRight className="ml-2 size-4" />
              </Link>

              <Link
                href="/about"
                className="button-common button-outline border-primary/25 bg-card hover:border-primary/40 hover:bg-muted/60"
              >
                {t("আমাদের সম্পর্কে জানুন", "Learn About Us")}
              </Link>
            </div>

            {/* Trust Information Area */}
            <div className="mt-7 inline-flex items-center gap-3 rounded-xl border border-border/80 bg-card px-4 py-2.5 text-left">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <BookOpen className="size-4.5" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {schoolName}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {branding.address
                    ? branding.address
                    : t(heroData.trustTitle, "Knowledge • Ethics • Character")}
                </p>
              </div>
            </div>
          </div>

          {/* Right Institutional Photograph */}
          <div className="md:col-span-6">
            <div className="relative mx-auto max-w-lg md:max-w-none">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl rounded-bl-[3.5rem] border border-border bg-muted shadow-md lg:aspect-[5/4]">
                <Image
                  src={heroData.image}
                  alt={schoolName}
                  fill
                  priority
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
