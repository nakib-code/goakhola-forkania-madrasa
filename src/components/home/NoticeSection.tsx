"use client";

import Link from "next/link";
import { ArrowRight, CalendarDays, Pin } from "lucide-react";

import { noticeSectionData, notices } from "@/data/home";
import { useLanguage } from "@/providers/language-provider";

const NOTICE_EN: Record<
  number,
  { title: string; description: string; date: string; category: string }
> = {
  1: {
    title: "2026 Academic Year Admission Notice",
    description:
      "Admission activities for various classes in the new academic year have started.",
    date: "18 Aug 2026",
    category: "Admission",
  },
  2: {
    title: "Annual Examination Schedule",
    description:
      "The annual examination timetable for 2026 has been published.",
    date: "15 Aug 2026",
    category: "Exam",
  },
  3: {
    title: "Weekly Holiday Notice",
    description:
      "Notice regarding the institution's weekly holiday and scheduled activities.",
    date: "12 Aug 2026",
    category: "General",
  },
  4: {
    title: "Guardian Meeting Announcement",
    description:
      "A guardian meeting will be held to discuss student learning and progress.",
    date: "10 Aug 2026",
    category: "Meeting",
  },
};

export function NoticeSection() {
  const { t, isBn } = useLanguage();

  return (
    <section className="py-12 md:py-16">
      <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-card px-3 py-1 text-xs font-medium text-primary sm:text-sm">
            <Pin className="size-3.5 text-accent" />
            {t(noticeSectionData.badge, "Notices")}
          </span>

          <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            {t(noticeSectionData.title, "Important")}{" "}
            <span className="text-primary">
              {t(noticeSectionData.highlightedTitle, "Notices & Announcements")}
            </span>
          </h2>
        </div>

        <Link
          href="/notice"
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          {t(noticeSectionData.allButtonText, "View All Notices")}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {notices.map((notice) => {
          const en = NOTICE_EN[notice.id];
          return (
            <Link
              key={notice.id}
              href="/notice"
              className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/35"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1 font-medium text-primary">
                    <CalendarDays className="size-3.5" />
                    {isBn ? notice.date : (en?.date ?? notice.date)}
                  </span>
                  <span>•</span>
                  <span className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium">
                    {isBn ? notice.category : (en?.category ?? notice.category)}
                  </span>
                  {notice.isNew && (
                    <span className="rounded-md bg-accent/15 px-2 py-0.5 text-[11px] font-semibold text-accent">
                      {t("নতুন", "New")}
                    </span>
                  )}
                </div>

                <h3 className="mt-1.5 text-sm font-semibold leading-snug text-foreground group-hover:text-primary sm:text-base">
                  {isBn ? notice.title : (en?.title ?? notice.title)}
                </h3>
              </div>

              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <ArrowRight className="size-4" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
