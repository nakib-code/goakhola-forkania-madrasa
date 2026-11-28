"use client";

import { Bell, Search, X } from "lucide-react";
import { useLanguage } from "@/providers/language-provider";

interface NoticeHeroProps {
  search?: string;
  onSearchChange?: (value: string) => void;
}

export function NoticeHero({ search = "", onSearchChange }: NoticeHeroProps) {
  const { t } = useLanguage();

  return (
    <section className="container-common py-10 md:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
          <Bell className="h-7 w-7 text-primary" />
        </div>

        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
          <span className="h-2 w-2 rounded-full bg-primary" />
          {t("গুরুত্বপূর্ণ ঘোষণা", "Important Announcements")}
        </div>

        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          {t("সকল", "All")}
          <span className="text-primary">{t(" নোটিশ", " Notices")}</span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
          {t(
            "মাদ্রাসার ভর্তি, পরীক্ষা, ছুটি, ফলাফল এবং অন্যান্য গুরুত্বপূর্ণ ঘোষণা এখানে পাওয়া যাবে।",
            "Find all admission, exam, holiday, result, and general notices from the institution here.",
          )}
        </p>

        {/* Live Search */}
        <div className="relative mx-auto mt-8 max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />

          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder={t("নোটিশ খুঁজুন...", "Search notices...")}
            aria-label={t("নোটিশ খুঁজুন", "Search notices")}
            className="h-14 w-full rounded-2xl border bg-background pl-12 pr-11 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
          {search && onSearchChange && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label={t("খোঁজ মুছুন", "Clear search")}
              className="absolute right-3 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}