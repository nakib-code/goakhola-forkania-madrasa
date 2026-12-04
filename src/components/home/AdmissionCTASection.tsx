"use client";

import { ArrowRight, BookOpen, Search } from "lucide-react";
import Link from "next/link";
import type { SchoolBranding } from "@/lib/school-branding";
import { useLanguage } from "@/providers/language-provider";

export function AdmissionCTASection({
  branding,
}: {
  branding: SchoolBranding;
}) {
  const { t, isBn } = useLanguage();
  const schoolName = isBn ? branding.name : (branding.nameEn ?? branding.name);

  return (
    <section className="section-common">
      <div className="relative isolate overflow-hidden rounded-3xl bg-primary px-5 py-12 text-primary-foreground sm:px-10 sm:py-16 lg:px-16">
        {/* Decorative circles */}
        <div className="absolute -right-20 -top-20 -z-10 h-56 w-56 rounded-full bg-white/10" />
        <div className="absolute -bottom-24 -left-16 -z-10 h-64 w-64 rounded-full bg-white/5" />

        {/* Content */}
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium backdrop-blur-sm sm:text-sm">
            <BookOpen className="h-4 w-4" />
            {t("অনলাইন ভর্তি কার্যক্রম", "Online Admission Portal")}
          </div>

          {/* Heading */}
          <h2 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
            {t("আপনার সন্তানের সুন্দর ভবিষ্যৎ", "Start Your Child's Journey")}
            <br className="hidden sm:block" />
            {t("গড়ার যাত্রা শুরু হোক আজ থেকেই", "Toward a Bright Future Today")}
          </h2>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-primary-foreground/85 sm:text-base sm:leading-8">
            {t(
              `দ্বীনি শিক্ষা, নৈতিকতা ও আদর্শের সমন্বয়ে আপনার সন্তানকে গড়ে তুলতে ${schoolName}-এর সাথে যুক্ত হোন। ঘরে বসেই অনলাইনে আবেদন জমা দিন ও আবেদনের অবস্থা ট্র্যাক করুন।`,
              `Join ${schoolName} to nurture your child with Islamic education, ethics, and strong character. Apply online from home and track your application status anytime.`,
            )}
          </p>

          {/* Actions */}
          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:justify-center">
            <Link
              href="/admission/apply"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-background px-5 text-sm font-semibold text-foreground shadow-sm transition-transform hover:-translate-y-0.5 sm:h-12 sm:px-6"
            >
              {t("ভর্তি আবেদন করুন", "Apply for Admission")}
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/admission/track"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 text-sm font-medium backdrop-blur-sm transition-colors hover:bg-white/20 sm:h-12 sm:px-6"
            >
              <Search className="h-4 w-4" />
              {t("আবেদন ট্র্যাক করুন", "Track Application")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
