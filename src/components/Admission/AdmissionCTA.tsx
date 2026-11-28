"use client";

import { ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/providers/language-provider";

const AdmissionCTA = () => {
  const { t } = useLanguage();

  return (
    <section className="px-4 py-16 md:py-20">
      <div className="mx-auto max-w-5xl rounded-3xl bg-primary px-6 py-12 text-center text-primary-foreground shadow-xl shadow-primary/15 sm:px-10 md:py-16">
        <p className="text-xs font-semibold uppercase tracking-widest opacity-80">
          {t("অনলাইন ভর্তি কার্যক্রম", "Online Admission Portal")}
        </p>

        <h2 className="mt-2 text-2xl font-bold sm:text-3xl md:text-4xl">
          {t("আপনার সন্তানের ভর্তি নিশ্চিত করুন", "Confirm Your Child's Admission")}
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed opacity-90 sm:text-base">
          {t(
            "আপনার সন্তানের দ্বীনি ও আধুনিক শিক্ষার সুন্দর যাত্রা শুরু হোক আমাদের সাথে। ঘরে বসেই অনলাইনে আবেদন জমা দিন ও আবেদনের অবস্থা ট্র্যাক করুন।",
            "Begin your child's journey of Islamic and modern education with us. Apply online from home and track application progress anytime.",
          )}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/admission/apply"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-white px-7 text-sm font-semibold text-primary shadow-sm transition hover:bg-white/90 sm:w-auto"
          >
            {t("ভর্তি আবেদন করুন", "Apply for Admission")}
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/admission/track"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 text-sm font-semibold text-white transition hover:bg-white/20 sm:w-auto"
          >
            <Search className="h-4 w-4" />
            {t("আবেদন ট্র্যাক করুন", "Track Application")}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AdmissionCTA;
