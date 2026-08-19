"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Images } from "lucide-react";

const galleryItems = [
  {
    id: 1,
    title: "শিক্ষার্থীদের পাঠদান",
    category: "শিক্ষা",
    image: "/images/gallery/gallery.jpeg",
    className: "md:row-span-2",
  },
  {
    id: 2,
    title: "মাদরাসা প্রাঙ্গণ",
    category: "ক্যাম্পাস",
    image: "/images/gallery/gallery.jpeg",
    className: "",
  },
  {
    id: 3,
    title: "শিক্ষার্থীদের কার্যক্রম",
    category: "কার্যক্রম",
    image: "/images/gallery/gallery.jpeg",
    className: "",
  },
  {
    id: 4,
    title: "বার্ষিক অনুষ্ঠান",
    category: "অনুষ্ঠান",
    image: "/images/gallery/gallery.jpeg",
    className: "md:col-span-2",
  },
  {
    id: 5,
    title: "স্মরণীয় মুহূর্ত",
    category: "অনুষ্ঠান",
    image: "/images/gallery/gallery.jpeg",
    className: "",
  },
];

export function GallerySection() {
  return (
    <section className="container-common overflow-hidden py-8 md:py-16">
      <div >
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary sm:px-4 sm:py-1.5 sm:text-sm">
              <Images className="h-3.5 w-3.5" />
              ফটো গ্যালারি
            </span>

            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:mt-4 sm:text-3xl lg:text-4xl">
              আমাদের{" "}
              <span className="text-primary">স্মরণীয় মুহূর্ত</span>
            </h2>

            <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              শিক্ষা, সংস্কৃতি ও বিভিন্ন কার্যক্রমের কিছু স্মরণীয় মুহূর্ত
              আমাদের গ্যালারিতে তুলে ধরা হয়েছে।
            </p>
          </div>

          {/* Filter */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {["সকল", "শিক্ষা", "অনুষ্ঠান", "ক্যাম্পাস"].map((item, index) => (
              <button
                key={item}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  index === 0
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery */}
        <div className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 md:grid-cols-4">
          {galleryItems.map((item) => (
            <Link
              key={item.id}
              href={`/gallery/${item.id}`}
              className={`group relative overflow-hidden rounded-2xl ${item.className}`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                <span className="text-[10px] font-medium uppercase tracking-wider text-white/70 sm:text-xs">
                  {item.category}
                </span>

                <div className="mt-1 flex items-end justify-between gap-2">
                  <h3 className="text-sm font-semibold sm:text-base">
                    {item.title}
                  </h3>

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-7 flex justify-center">
          <Link
            href="/gallery"
            className="inline-flex h-11 items-center gap-2 rounded-xl border px-5 text-sm font-medium transition-colors hover:bg-muted"
          >
            সব ছবি দেখুন
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}