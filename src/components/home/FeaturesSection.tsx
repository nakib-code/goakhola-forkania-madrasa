"use client";

import { features } from "../../data/home";
import { useLanguage } from "@/providers/language-provider";

const FEATURES_EN: Record<number, { title: string; description: string }> = {
  1: {
    title: "Islamic & Ethical Education",
    description:
      "Building strong Islamic foundations and moral values in the light of Quran and Sunnah.",
  },
  2: {
    title: "Quality Instruction",
    description:
      "Structured, effective teaching tailored to each student's learning progress.",
  },
  3: {
    title: "Experienced Faculty",
    description:
      "Caring, responsible, and qualified teachers dedicated to every learner.",
  },
  4: {
    title: "Safe Learning Environment",
    description:
      "Maintaining a disciplined, peaceful, and safe campus for students.",
  },
  5: {
    title: "Character Building",
    description:
      "Encouraging honesty, discipline, responsibility, and noble character.",
  },
  6: {
    title: "Humane Values",
    description:
      "Cultivating compassion, mutual respect, and responsibility toward society.",
  },
};

export function FeaturesSection() {
  const { t, isBn } = useLanguage();

  return (
    <section className="container-common overflow-hidden py-8 md:py-16">
      <div>
        {/* Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary sm:px-4 sm:py-1.5 sm:text-sm">
            {t("আমাদের বৈশিষ্ট্য", "Our Strengths")}
          </span>

          <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight sm:mt-4 sm:text-3xl lg:text-4xl">
            {t("শিক্ষার্থীদের জন্য", "Special Initiatives")}{" "}
            <span className="text-primary">
              {t("আমাদের বিশেষ উদ্যোগ", "For Our Students")}
            </span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            {t(
              "জ্ঞান, নৈতিকতা ও আদর্শের সমন্বয়ে শিক্ষার্থীদের সুন্দর ভবিষ্যৎ গঠনে আমরা প্রতিশ্রুতিবদ্ধ।",
              "We are committed to shaping a bright future for students through knowledge, ethics, and values.",
            )}
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            const en = FEATURES_EN[feature.id];

            return (
              <div
                key={feature.id}
                className="group rounded-2xl border bg-background p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-5 text-base font-semibold sm:text-lg">
                  {isBn ? feature.title : (en?.title ?? feature.title)}
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {isBn
                    ? feature.description
                    : (en?.description ?? feature.description)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}