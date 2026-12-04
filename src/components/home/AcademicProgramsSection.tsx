"use client";

import {
  ArrowRight,
  BookOpenCheck,
  Compass,
  GraduationCap,
  ScrollText,
} from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/providers/language-provider";

const programs = [
  {
    id: "nurani",
    icon: BookOpenCheck,
    titleBn: "নূরানী বিভাগ",
    titleEn: "Noorani Department",
    levelBn: "প্রাথমিক স্তর",
    levelEn: "Primary Level",
    descriptionBn:
      "শিশুদের জন্য বিশুদ্ধ তাজবীদসহ কুরআন শিক্ষা, আরবি হরফ পরিচিতি, বাংলা, ইংরেজি ও গণিতের মৌলিক ভিত্তি গঠন।",
    descriptionEn:
      "Foundational Quranic reading with proper Tajweed alongside essential Bangla, English, and Mathematics for young learners.",
  },
  {
    id: "nazera",
    icon: ScrollText,
    titleBn: "নাজেরা বিভাগ",
    titleEn: "Nazera Department",
    levelBn: "কুরআন তিলাওয়াত",
    levelEn: "Quran Recitation",
    descriptionBn:
      "মাখরাজ ও তাজবীদের নিয়ম অনুসরণ করে সম্পূর্ণ কুরআনুল কারীম সহীহভাবে দেখে দেখে তিলাওয়াত করার বিশেষ প্রশিক্ষণ।",
    descriptionEn:
      "Structured training in fluent and accurate Quranic recitation with full adherence to Makhraj and Tajweed rules.",
  },
  {
    id: "hifz",
    icon: Compass,
    titleBn: "হিফজ বিভাগ",
    titleEn: "Hifz Department",
    levelBn: "হিফজুল কুরআন",
    levelEn: "Quran Memorization",
    descriptionBn:
      "অভিজ্ঞ হাফেজ উস্তাদগণের তত্ত্বাবধানে নিয়মিত সবক, সাতসবক ও আমুখতার মাধ্যমে পূর্ণাঙ্গ কুরআন হিফজের সুব্যবস্থা।",
    descriptionEn:
      "Complete memorization of the Holy Quran under experienced Huffaz with daily revision and individual attention.",
  },
  {
    id: "kitab",
    icon: GraduationCap,
    titleBn: "কিতাব বিভাগ",
    titleEn: "Kitab Department",
    levelBn: "উচ্চতর দ্বীনি শিক্ষা",
    levelEn: "Islamic Sciences",
    descriptionBn:
      "তাফসীর, হাদীস, ফিকহ, আরবি সাহিত্য ও উসূল বিষয়ে গভীর জ্ঞান অর্জন এবং আদর্শ আলেম হিসেবে গড়ে তোলার পাঠ্যক্রম।",
    descriptionEn:
      "Comprehensive study of Tafsir, Hadith, Fiqh, and Arabic literature to nurture knowledgeable and principled scholars.",
  },
];

export function AcademicProgramsSection() {
  const { t, isBn } = useLanguage();

  return (
    <section className="border-y border-border/60 bg-card py-12 md:py-16">
      <div className="container-common">
        <div className="mb-8 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-accent/35 bg-background px-3.5 py-1 text-xs font-medium text-primary sm:text-sm">
              {t("শিক্ষা বিভাগসমূহ", "Academic Programs")}
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {t("আমাদের ", "Our ")}
              <span className="text-primary">
                {t("পাঠ্যক্রম ও বিভাগসমূহ", "Academic Departments")}
              </span>
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base">
              {t(
                "শিক্ষার্থীদের বয়স ও মেধা অনুযায়ী ধাপে ধাপে দ্বীনি ও আধুনিক শিক্ষার সুসমন্বিত পাঠ্যক্রম পরিচালিত হয়।",
                "Structured Islamic and modern academic departments tailored to each stage of a student's growth.",
              )}
            </p>
          </div>

          <Link
            href="/admission"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            {t("ভর্তি তথ্য দেখুন", "View Admission Info")}
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
          {programs.map((program) => {
            const Icon = program.icon;
            return (
              <article
                key={program.id}
                className="group flex items-start gap-4 rounded-xl border border-border bg-background p-5 transition-colors hover:border-primary/35"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-foreground sm:text-lg">
                      {isBn ? program.titleBn : program.titleEn}
                    </h3>
                    <span className="text-xs font-medium text-accent">
                      {isBn ? program.levelBn : program.levelEn}
                    </span>
                  </div>

                  <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                    {isBn ? program.descriptionBn : program.descriptionEn}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
