"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Images } from "lucide-react";
import { useState } from "react";
import { galleryItems } from "../../data/home";
import { useLanguage } from "@/providers/language-provider";

const GALLERY_FILTERS = [
  { key: "ALL", bn: "সকল", en: "All" },
  { key: "শিক্ষা", bn: "শিক্ষা", en: "Education" },
  { key: "অনুষ্ঠান", bn: "অনুষ্ঠান", en: "Events" },
  { key: "ক্যাম্পাস", bn: "ক্যাম্পাস", en: "Campus" },
];

const GALLERY_EN: Record<number, { title: string; category: string }> = {
  1: { title: "Classroom Learning", category: "Education" },
  2: { title: "Campus Grounds", category: "Campus" },
  3: { title: "Student Activities", category: "Activities" },
  4: { title: "Annual Ceremony", category: "Events" },
  5: { title: "Memorable Moments", category: "Events" },
};

export function GallerySection() {
  const { t, isBn } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("ALL");

  const uniqueGalleryItems = galleryItems.filter(
    (item, index, self) =>
      self.findIndex((other) => other.image === item.image) === index,
  );

  const visibleItems =
    activeFilter === "ALL"
      ? uniqueGalleryItems
      : uniqueGalleryItems.filter((item) => item.category === activeFilter);

  return (
    <section id="gallery" className="container-common overflow-hidden py-8 md:py-16">
      <div>
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary sm:px-4 sm:py-1.5 sm:text-sm">
              <Images className="h-3.5 w-3.5" />
              {t("ফটো গ্যালারি", "Photo Gallery")}
            </span>

            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:mt-4 sm:text-3xl lg:text-4xl">
              {t("আমাদের", "Our")}{" "}
              <span className="text-primary">
                {t("স্মরণীয় মুহূর্ত", "Memorable Moments")}
              </span>
            </h2>

            <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              {t(
                "শিক্ষা, সংস্কৃতি ও বিভিন্ন কার্যক্রমের কিছু স্মরণীয় মুহূর্ত আমাদের গ্যালারিতে তুলে ধরা হয়েছে।",
                "Highlights from our academic, cultural, and campus activities.",
              )}
            </p>
          </div>

          {/* Filter */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {GALLERY_FILTERS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveFilter(item.key)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  activeFilter === item.key
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                }`}
              >
                {isBn ? item.bn : item.en}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery */}
        <div className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 md:grid-cols-4">
          {visibleItems.map((item) => {
            const en = GALLERY_EN[item.id];
            const displayTitle = isBn ? item.title : (en?.title ?? item.title);
            return (
              <Link
                key={item.id}
                href="/#gallery"
                className={`group relative overflow-hidden rounded-2xl ${item.className}`}
              >
                <Image
                  src={item.image}
                  alt={displayTitle}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Content */}
                <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                  <span className="text-[10px] font-medium uppercase tracking-wider text-white/70 sm:text-xs">
                    {isBn ? item.category : (en?.category ?? item.category)}
                  </span>

                  <div className="mt-1 flex items-end justify-between gap-2">
                    <h3 className="text-sm font-semibold sm:text-base">
                      {displayTitle}
                    </h3>

                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-7 flex justify-center">
          <Link
            href="/admission"
            className="inline-flex h-11 items-center gap-2 rounded-xl border px-5 text-sm font-medium transition-colors hover:bg-muted"
          >
            {t("ভর্তি তথ্য দেখুন", "View Admission Info")}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}