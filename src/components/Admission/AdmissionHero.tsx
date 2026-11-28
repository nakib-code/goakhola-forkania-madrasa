"use client";

import { ArrowRight, BookOpen, ChevronDown, Search } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/providers/language-provider";

export function AdmissionHero() {
  const { t } = useLanguage();

  return (
    <section className="container-common overflow-hidden py-8 md:py-16">
      <div className="flex flex-col gap-10 md:flex-row md:items-center md:gap-12">
        {/* Content */}
        <div className="flex-1 text-center md:text-left">
          {/* Admission Badge */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <span className="h-2 w-2 rounded-full bg-primary" />
            {t(
              "২০২৬ শিক্ষাবর্ষে ভর্তি কার্যক্রম চলছে",
              "Admissions Open for 2026 Academic Year",
            )}
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-bold leading-[1.3] tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl">
            {t("দ্বীনি ও আধুনিক শিক্ষায়", "Islamic & Modern Education")}
            <span className="mt-2 block text-primary">
              {t("গড়ে উঠুক ভবিষ্যৎ", "Building a Bright Future")}
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground md:mx-0 md:text-lg">
            {t(
              "মানসম্মত দ্বীনি ও সাধারণ শিক্ষার সমন্বয়ে আপনার সন্তানের জ্ঞান, নৈতিকতা ও ভবিষ্যৎ গড়ে তুলতে আমরা প্রতিশ্রুতিবদ্ধ। ভর্তি সংক্রান্ত সকল তথ্য এখানে জানতে পারবেন।",
              "We are committed to shaping your child's knowledge, ethics, and future through quality Islamic and general education. Explore all admission details here.",
            )}
          </p>

          {/* Actions */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
            <Link
              href="/admission/apply"
              className="button-common button-primary h-12 w-full rounded-xl px-6 sm:w-auto"
            >
              {t("ভর্তি আবেদন করুন", "Apply for Admission")}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>

            <Link
              href="/admission/track"
              className="button-common button-outline h-12 w-full gap-2 rounded-xl px-6 sm:w-auto"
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
              <p className="text-sm font-semibold">
                {t("জ্ঞান • নৈতিকতা • আদর্শ", "Knowledge • Ethics • Character")}
              </p>
              <p className="text-xs text-muted-foreground">
                {t("সুন্দর ভবিষ্যতের প্রত্যয়ে", "Committed to a Brighter Tomorrow")}
              </p>
            </div>
          </div>
        </div>

        {/* Info Card */}
        <div className="flex-1">
          <div className="mx-auto max-w-md rounded-3xl border bg-background p-6 shadow-xl">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10">
                🔔
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  {t("গুরুত্বপূর্ণ নোটিশ", "Important Notice")}
                </p>

                <h2 className="font-bold">
                  {t("অনলাইন ভর্তি আবেদন চলছে", "Online Admissions Open")}
                </h2>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl bg-muted/50 p-4">
                <p className="text-xs text-muted-foreground">
                  {t("ধাপ ১", "Step 1")}
                </p>
                <p className="mt-1 font-semibold">
                  {t(
                    "অনলাইন ফর্ম পূরণ করে আবেদন নম্বর সংগ্রহ করুন",
                    "Complete the online form and save your Application Number",
                  )}
                </p>
              </div>

              <div className="rounded-xl bg-muted/50 p-4">
                <p className="text-xs text-muted-foreground">
                  {t("ধাপ ২", "Step 2")}
                </p>
                <p className="mt-1 font-semibold">
                  {t(
                    "ট্র্যাকিং পাতায় পেমেন্ট TrxID জমা দিন ও অবস্থা দেখুন",
                    "Submit payment TrxID and check status on the Track page",
                  )}
                </p>
              </div>
            </div>

            <Link
              href="/admission/apply"
              className="button-common button-primary mt-6 h-11 w-full rounded-xl"
            >
              {t("এখনই আবেদন করুন", "Apply Now")}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="mt-12 flex justify-center md:hidden">
        <ChevronDown className="h-5 w-5 animate-bounce text-muted-foreground" />
      </div>
    </section>
  );
}
