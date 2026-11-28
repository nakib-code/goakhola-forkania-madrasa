import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";

import { teachers } from "@/data/home";

export function TeachersSection() {
  return (
    <section id="teachers" className="section-common">
        {/* Section Header */}
        <div className="mb-8 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary sm:px-4 sm:py-1.5 sm:text-sm">
              <GraduationCap className="size-3.5 sm:size-4" />
              শিক্ষক মণ্ডলী
            </span>

            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:mt-4 sm:text-3xl lg:text-4xl">
              আমাদের সম্মানিত{" "}
              <span className="text-primary">শিক্ষকবৃন্দ</span>
            </h2>

            <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              অভিজ্ঞ ও দায়িত্বশীল শিক্ষক মণ্ডলীর তত্ত্বাবধানে শিক্ষার্থীদের
              জ্ঞান, নৈতিকতা ও আদর্শ গঠনে আমরা আন্তরিকভাবে কাজ করে যাচ্ছি।
            </p>
          </div>

          {/* Desktop Button */}
          <Link
            href="/#teachers"
            className="group hidden shrink-0 items-center gap-2 text-sm font-medium text-primary transition-opacity hover:opacity-80 sm:inline-flex"
          >
            সকল শিক্ষক দেখুন
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Teachers Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {teachers.map((teacher) => (
            <div
              key={teacher.id}
              className="group overflow-hidden rounded-2xl border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Teacher Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={teacher.image}
                  alt={teacher.name}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Teacher Info */}
              <div className="p-4 sm:p-5">
                <h3 className="text-base font-semibold sm:text-lg">
                  {teacher.name}
                </h3>

                <p className="mt-1 text-sm font-medium text-primary">
                  {teacher.designation}
                </p>

                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  {teacher.subject}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Button */}
        <div className="mt-6 flex justify-center sm:hidden">
          <Link
            href="/#teachers"
            className="group inline-flex h-11 items-center gap-2 rounded-xl border bg-background px-5 text-sm font-medium transition-colors hover:bg-muted"
          >
            সকল শিক্ষক দেখুন
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
    </section>
  );
}