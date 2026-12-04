"use client";

import Image from "next/image";

import { muhtamimData } from "@/data/home";
import { useLanguage } from "@/providers/language-provider";

const MUHTAMIM_MESSAGES_EN = [
  "Bismillahir Rahmanir Rahim. By the mercy of Almighty Allah, Darul Uloom works sincerely to provide students with contemporary knowledge alongside Islamic and ethical education. We believe education is not only about acquiring information, but also about shaping thought, character, values, and responsibility.",
  "Our mission is to enrich students in faith, practice, and noble character in the light of Quran and Sunnah while building proficiency in Bangla, Arabic, English, and essential general subjects within a disciplined, welcoming environment.",
  "We pray our students grow into capable, honest, and responsible citizens who serve their families, communities, and faith. May Allah accept our efforts and bless our learners. Ameen.",
];

export function MuhtamimMessage() {
  const { t, isBn } = useLanguage();
  const isPlaceholder =
    !muhtamimData.name || muhtamimData.name.includes("[");

  if (isPlaceholder) {
    return null;
  }

  const messages = isBn ? muhtamimData.messages : MUHTAMIM_MESSAGES_EN;

  return (
    <section className="section-common">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-8 text-center sm:mb-12">
          <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary sm:px-4 sm:py-1.5 sm:text-sm">
            {t(muhtamimData.badge, "Principal's Message")}
          </span>

          <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight sm:mt-4 sm:text-3xl md:text-4xl">
            {t(muhtamimData.title, "Knowledge, Ideals & Ethics for a")}{" "}
            <span className="text-primary">
              {t(muhtamimData.highlightedTitle, "Bright Future")}
            </span>
          </h2>
        </div>

        {/* Main Content */}
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
          {/* Image */}
          <div className="flex justify-center md:justify-start">
            <div className="relative w-full max-w-md">
              {/* Main Image */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border-4 border-primary/10 bg-primary/5 shadow-lg">
                <Image
                  src={muhtamimData.image}
                  alt={t(muhtamimData.imageAlt, "Principal of Darul Uloom")}
                  fill
                  priority={false}
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Decorative Circle */}
              <div className="absolute -bottom-5 -left-5 -z-10 size-28 rounded-full bg-primary/10 sm:size-36" />

              {/* Small Decorative Element */}
              <div className="absolute -right-3 -top-3 -z-10 size-16 rounded-2xl bg-primary/5 sm:size-20" />
            </div>
          </div>

          {/* Message */}
          <div className="text-center md:text-left">
            {/* Messages */}
            <div className="space-y-5 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              {messages.map((message, index) => (
                <p key={index}>{message}</p>
              ))}
            </div>

            {/* Muhtamim Information */}
            <div className="mt-7 border-t border-border pt-5 text-center md:text-left">
              <h3 className="text-base font-semibold sm:text-lg">
                {t(muhtamimData.name, "Mawlana [Principal's Name]")}
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                {t(muhtamimData.designation, "Muhtamim / Principal")}
              </p>

              <p className="text-xs text-muted-foreground sm:text-sm">
                {t(muhtamimData.institution, "Darul Uloom")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}