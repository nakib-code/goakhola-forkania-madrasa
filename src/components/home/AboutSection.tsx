"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Compass, HeartHandshake, Target } from "lucide-react";
import { useLanguage } from "@/providers/language-provider";

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-12 md:py-16">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Campus Image */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-muted shadow-sm">
            <Image
              src="/images/madrasa-campus.jpeg"
              alt={t("মাদ্রাসা শিক্ষা ও ক্যাম্পাস", "Madrasa Education & Campus")}
              fill
              sizes="(max-width: 1023px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Structured Institutional Introduction */}
        <div className="lg:col-span-7">
          <span className="inline-flex rounded-full border border-accent/35 bg-card px-3.5 py-1 text-xs font-medium text-primary sm:text-sm">
            {t("মাদ্রাসার পরিচিতি", "About the Institution")}
          </span>

          <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
            {t("দ্বীনি ও আধুনিক শিক্ষার সমন্বয়ে", "Blending Islamic & Modern Education")}{" "}
            <span className="text-primary">
              {t("আগামীর প্রজন্ম", "For Future Generations")}
            </span>
          </h2>

          <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
            {t(
              "মহান আল্লাহর সন্তুষ্টি অর্জন এবং শিক্ষার্থীদের দ্বীনি জ্ঞান, নৈতিকতা ও প্রয়োজনীয় আধুনিক জ্ঞানে সমৃদ্ধ করে গড়ে তোলার উদ্দেশ্যে আমাদের প্রতিষ্ঠান কাজ করে যাচ্ছে।",
              "Our institution is dedicated to enriching students with Islamic knowledge, strong ethics, and essential modern education.",
            )}
          </p>

          {/* Purpose, Mission & Values */}
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="mb-2 flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <BookOpen className="size-4.5" />
              </div>
              <h3 className="text-sm font-semibold">{t("আমাদের উদ্দেশ্য", "Our Purpose")}</h3>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                {t(
                  "দ্বীনি ও নৈতিক শিক্ষার পাশাপাশি প্রয়োজনীয় আধুনিক জ্ঞান অর্জন।",
                  "Essential modern knowledge alongside Islamic education.",
                )}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-4">
              <div className="mb-2 flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Target className="size-4.5" />
              </div>
              <h3 className="text-sm font-semibold">{t("আমাদের লক্ষ্য", "Our Mission")}</h3>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                {t(
                  "জ্ঞানী, আদর্শবান ও নৈতিকতাসম্পন্ন মানুষ হিসেবে শিক্ষার্থীদের গড়ে তোলা।",
                  "Nurturing knowledgeable, principled, and moral students.",
                )}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-4">
              <div className="mb-2 flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <HeartHandshake className="size-4.5" />
              </div>
              <h3 className="text-sm font-semibold">{t("আমাদের মূল্যবোধ", "Our Values")}</h3>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                {t(
                  "সততা, শৃঙ্খলা, আদব-কায়দা ও মানবিক মূল্যবোধের চর্চা।",
                  "Practicing honesty, discipline, manners, and compassion.",
                )}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <Link
              href="/about"
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Compass className="size-4" />
              {t("বিস্তারিত জানুন", "Learn More")}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
