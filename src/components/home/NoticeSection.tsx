import Link from "next/link";

import { ArrowRight, CalendarDays, Pin } from "lucide-react";

import { noticeSectionData, notices } from "@/data/home";

export function NoticeSection() {
  return (
    <section className="section-common overflow-hidden">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            {/* Badge */}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 px-3 py-1 text-xs font-medium text-red-600 dark:text-red-400 sm:px-4 sm:py-1.5 sm:text-sm">
              <Pin className="size-3.5" />
              {noticeSectionData.badge}
            </span>

            {/* Title */}
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:mt-4 sm:text-3xl lg:text-4xl">
              {noticeSectionData.title}{" "}
              <span className="text-red-600 dark:text-red-400">
                {noticeSectionData.highlightedTitle}
              </span>
            </h2>

            {/* Description */}
            <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              {noticeSectionData.description}
            </p>
          </div>

          {/* Desktop Button */}
          <Link
            href="/notice"
            className="group hidden shrink-0 items-center gap-2 text-sm font-medium text-red-600 transition-colors hover:text-red-700 hover:underline dark:text-red-400 dark:hover:text-red-300 sm:inline-flex"
          >
            {noticeSectionData.allButtonText}

            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Notice List */}
        <div className="space-y-3 sm:space-y-4">
          {notices.map((notice) => (
            <Link
              key={notice.id}
              href={`/notice/${notice.id}`}
              className="group block rounded-2xl border bg-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-500/30 hover:shadow-md sm:p-5"
            >
              <div className="flex items-start gap-3 sm:gap-5">
                {/* Desktop Date */}
                <div className="hidden shrink-0 flex-col items-center justify-center rounded-xl bg-red-500/10 px-4 py-3 text-center sm:flex">
                  <CalendarDays className="mb-1 size-5 text-red-600 dark:text-red-400" />

                  <span className="text-xs font-medium text-red-600 dark:text-red-400">
                    {notice.date}
                  </span>
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1">
                  {/* Category + New */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                      {notice.category}
                    </span>

                    {notice.isNew && (
                      <span className="rounded-full bg-red-500/10 px-2.5 py-1 text-[11px] font-semibold text-red-600 dark:text-red-400">
                        নতুন
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="mt-2 text-sm font-semibold transition-colors group-hover:text-red-600 dark:group-hover:text-red-400 sm:text-base">
                    {notice.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground sm:text-sm sm:leading-6">
                    {notice.description}
                  </p>

                  {/* Mobile Date */}
                  <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground sm:hidden">
                    <CalendarDays className="size-3.5" />
                    {notice.date}
                  </div>
                </div>

                {/* Arrow */}
                <div className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-muted transition-all duration-300 group-hover:bg-red-500 group-hover:text-white">
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile Button */}
        <div className="mt-6 flex justify-center sm:hidden">
          <Link
            href="/notice"
            className="inline-flex h-11 items-center gap-2 rounded-xl border px-5 text-sm font-medium text-red-600 transition-colors hover:bg-red-500/10 dark:text-red-400"
          >
            {noticeSectionData.allButtonText}

            <ArrowRight className="size-4" />
          </Link>
        </div>
    </section>
  );
}