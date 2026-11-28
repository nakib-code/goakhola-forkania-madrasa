"use client";

import { ArrowRight, BookOpen, ChevronDown, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { heroData } from "@/data/home";
import type { SchoolBranding } from "@/lib/school-branding";
import { useLanguage } from "@/providers/language-provider";

export function Hero({ branding }: { branding: SchoolBranding }) {
  const { t } = useLanguage();

  return (
    <section className="section-common overflow-hidden py-8 md:py-16">
      <div className="flex flex-col gap-10 md:flex-row md:items-center md:gap-12">
        <div className="flex-1 text-center md:text-left">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <span className="h-2 w-2 rounded-full bg-primary" />
            {t(heroData.badge, "Admissions Open for 2026 Academic Year")}
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-bold leading-[1.3] tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl">
            {t(heroData.title, "Blending Islamic & Modern Education")}

            <span className="mt-2 block text-primary">
              {t(heroData.highlightedTitle, "Shaping an Enlightened Generation")}
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground md:mx-0 md:text-lg">
            {t(
              heroData.description,
              "Alongside Quran and Sunnah, prepare your child with modern knowledge, strong ethics, and humane values for a bright future.",
            )}
          </p>

          {/* Actions */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
            <Link
              href="/admission/apply"
              className="button-common button-primary"
            >
              {t("ভর্তি আবেদন করুন", "Apply for Admission")}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>

            <Link
              href="/admission/track"
              className="button-common button-outline gap-2"
            >
              <Search className="h-4 w-4" />
              {t("আবেদন ট্র্যাক করুন", "Track Application")}
            </Link>
          </div>

          {/* Small Trust Info */}
          <div className="mt-8 flex items-center justify-center gap-3 md:justify-start">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>

            <div className="text-left">
              <p className="text-sm font-semibold">{branding.name}</p>

              <p className="text-xs text-muted-foreground">
                {t(heroData.trustTitle, "Knowledge • Ethics • Character")}
              </p>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="flex-1">
          <div className="relative mx-auto max-w-md">
            {/* Main Image */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-primary/10 shadow-xl">
              <Image
                src={heroData.image}
                alt={branding.name}
                fill
                priority
                className="object-cover"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-4 left-4 rounded-2xl bg-background px-4 py-3 shadow-lg ring-1 ring-border sm:left-6">
              <p className="text-xs text-muted-foreground">
                {t(heroData.floatingTitle, "Our Mission")}
              </p>

              <p className="text-sm font-bold">
                {t(heroData.floatingText, "Building Ideal Human Beings")}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 flex justify-center md:hidden">
        <ChevronDown className="h-5 w-5 animate-bounce text-muted-foreground" />
      </div>
    </section>
  );
}
