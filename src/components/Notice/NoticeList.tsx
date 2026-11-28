"use client";

import { useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  FileText,
} from "lucide-react";
import { Button } from "../ui/button";
import { useLanguage } from "@/providers/language-provider";

type NoticeCategory =
  | "সকল"
  | "ভর্তি"
  | "পরীক্ষা"
  | "ছুটি"
  | "ফলাফল"
  | "অন্যান্য";

type Notice = {
  id: number;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  date: string;
  dateEn: string;
  category: NoticeCategory;
  important?: boolean;
};

const categories: { key: NoticeCategory; en: string }[] = [
  { key: "সকল", en: "All" },
  { key: "ভর্তি", en: "Admission" },
  { key: "পরীক্ষা", en: "Exam" },
  { key: "ছুটি", en: "Holiday" },
  { key: "ফলাফল", en: "Results" },
  { key: "অন্যান্য", en: "Other" },
];

const CATEGORY_EN: Record<NoticeCategory, string> = {
  সকল: "All",
  ভর্তি: "Admission",
  পরীক্ষা: "Exam",
  ছুটি: "Holiday",
  ফলাফল: "Results",
  অন্যান্য: "Other",
};

const notices: Notice[] = [
  {
    id: 1,
    title: "২০২৬ শিক্ষাবর্ষে ভর্তি বিজ্ঞপ্তি",
    titleEn: "2026 Academic Year Admission Notice",
    description:
      "২০২৬ শিক্ষাবর্ষে বিভিন্ন শ্রেণিতে ভর্তি কার্যক্রম শুরু হয়েছে। আগ্রহী শিক্ষার্থীদের নির্ধারিত সময়ের মধ্যে আবেদন করার জন্য অনুরোধ করা হলো।",
    descriptionEn:
      "Admission for various classes in the 2026 academic year is now open. Interested students are requested to apply before the deadline.",
    date: "২৮ আগস্ট ২০২৬",
    dateEn: "28 Aug 2026",
    category: "ভর্তি",
    important: true,
  },
  {
    id: 2,
    title: "বার্ষিক পরীক্ষার সময়সূচি",
    titleEn: "Annual Examination Schedule",
    description:
      "২০২৬ সালের বার্ষিক পরীক্ষার সময়সূচি প্রকাশ করা হয়েছে। সকল শিক্ষার্থীকে নির্ধারিত সময় অনুযায়ী পরীক্ষায় অংশগ্রহণ করতে হবে।",
    descriptionEn:
      "The 2026 annual exam routine has been published. All students must attend exams according to the schedule.",
    date: "২৫ আগস্ট ২০২৬",
    dateEn: "25 Aug 2026",
    category: "পরীক্ষা",
  },
  {
    id: 3,
    title: "মাদ্রাসা বন্ধ সংক্রান্ত নোটিশ",
    titleEn: "Institution Holiday Notice",
    description:
      "বিশেষ কারণে আগামীকাল মাদ্রাসার সকল শ্রেণির পাঠদান কার্যক্রম বন্ধ থাকবে।",
    descriptionEn:
      "Due to special circumstances, all classes will remain closed tomorrow.",
    date: "২২ আগস্ট ২০২৬",
    dateEn: "22 Aug 2026",
    category: "ছুটি",
  },
  {
    id: 4,
    title: "অর্ধবার্ষিক পরীক্ষার ফলাফল",
    titleEn: "Half-Yearly Exam Results",
    description:
      "অর্ধবার্ষিক পরীক্ষার ফলাফল প্রকাশ করা হয়েছে। শিক্ষার্থীরা নিজ নিজ ফলাফল অফিস থেকে সংগ্রহ করতে পারবে।",
    descriptionEn:
      "Half-yearly exam results have been published. Students may collect their report cards from the office.",
    date: "১৮ আগস্ট ২০২৬",
    dateEn: "18 Aug 2026",
    category: "ফলাফল",
  },
  {
    id: 5,
    title: "অভিভাবক সমাবেশ",
    titleEn: "Guardian Meeting",
    description:
      "শিক্ষার্থীদের পড়াশোনা ও সার্বিক অগ্রগতি নিয়ে আলোচনা করার জন্য অভিভাবক সমাবেশের আয়োজন করা হয়েছে।",
    descriptionEn:
      "A guardian meeting has been arranged to discuss student learning and overall progress.",
    date: "১৫ আগস্ট ২০২৬",
    dateEn: "15 Aug 2026",
    category: "অন্যান্য",
  },
  {
    id: 6,
    title: "নতুন ক্লাস রুটিন প্রকাশ",
    titleEn: "New Class Routine Published",
    description:
      "নতুন শিক্ষাবর্ষের ক্লাস রুটিন প্রকাশ করা হয়েছে। সকল শিক্ষার্থীকে নিয়মিত রুটিন অনুসরণ করার নির্দেশ দেওয়া হলো।",
    descriptionEn:
      "The class routine for the new academic year has been published. All students are instructed to follow it regularly.",
    date: "১০ আগস্ট ২০২৬",
    dateEn: "10 Aug 2026",
    category: "অন্যান্য",
  },
];

export function NoticeList() {
  const { t, isBn } = useLanguage();
  const [activeCategory, setActiveCategory] =
    useState<NoticeCategory>("সকল");

  const [search, setSearch] = useState("");

  const filteredNotices = notices.filter((notice) => {
    const matchesCategory =
      activeCategory === "সকল" ||
      notice.category === activeCategory;

    const q = search.toLowerCase();
    const matchesSearch =
      notice.title.toLowerCase().includes(q) ||
      notice.titleEn.toLowerCase().includes(q) ||
      notice.description.toLowerCase().includes(q) ||
      notice.descriptionEn.toLowerCase().includes(q);

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="pb-16 md:pb-20">
      <div className="container-common">
        {/* Search for mobile / controlled search */}
        <div className="relative mb-6 md:hidden">
          <input
            type="text"
            placeholder={t("নোটিশ খুঁজুন...", "Search notices...")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-12 w-full rounded-xl border bg-background px-4 text-sm outline-none focus:border-primary"
          />
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category.key}
              type="button"
              onClick={() => setActiveCategory(category.key)}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition ${
                activeCategory === category.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
              }`}
            >
              {isBn ? category.key : category.en}
            </button>
          ))}
        </div>

        {/* Result Count */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold md:text-2xl">
              {t("সাম্প্রতিক নোটিশ", "Recent Notices")}
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              {t(
                `মোট ${filteredNotices.length}টি নোটিশ পাওয়া গেছে`,
                `${filteredNotices.length} notice(s) found`,
              )}
            </p>
          </div>
        </div>

        {/* Notice Cards */}
        <div className="grid gap-5">
          {filteredNotices.length > 0 ? (
            filteredNotices.map((notice) => (
              <NoticeCard
                key={notice.id}
                notice={notice}
                isBn={isBn}
                t={t}
              />
            ))
          ) : (
            <div className="rounded-2xl border py-16 text-center">
              <FileText className="mx-auto h-10 w-10 text-muted-foreground" />

              <h3 className="mt-4 font-semibold">
                {t("কোনো নোটিশ পাওয়া যায়নি", "No notices found")}
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                {t(
                  "অন্য কোনো শব্দ বা বিভাগ দিয়ে চেষ্টা করুন।",
                  "Try searching with a different keyword or category.",
                )}
              </p>
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="mt-10 flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="icon"
            disabled
            className="rounded-xl"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <Button className="rounded-xl">1</Button>

          <Button variant="outline" className="rounded-xl">
            2
          </Button>

          <Button variant="outline" className="rounded-xl">
            3
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="rounded-xl"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}

function NoticeCard({
  notice,
  isBn,
  t,
}: {
  notice: Notice;
  isBn: boolean;
  t: (bn: string, en: string) => string;
}) {
  return (
    <article className="group rounded-2xl border bg-background p-5 transition hover:-translate-y-0.5 hover:shadow-lg md:p-6">
      <div className="flex flex-col gap-5 md:flex-row md:items-center">
        {/* Icon */}
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
          <FileText className="h-6 w-6 text-primary" />
        </div>

        {/* Content */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              {isBn ? notice.category : CATEGORY_EN[notice.category]}
            </span>

            {notice.important && (
              <span className="rounded-full bg-destructive/10 px-3 py-1 text-xs font-medium text-destructive">
                {t("গুরুত্বপূর্ণ", "Important")}
              </span>
            )}
          </div>

          <h3 className="mt-3 text-lg font-bold transition group-hover:text-primary">
            {isBn ? notice.title : notice.titleEn}
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
            {isBn ? notice.description : notice.descriptionEn}
          </p>

          <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
            <CalendarDays className="h-4 w-4" />
            {isBn ? notice.date : notice.dateEn}
          </div>
        </div>

        {/* Action */}
        <Button
          variant="outline"
          className="w-full rounded-xl md:w-auto"
        >
          {t("বিস্তারিত দেখুন", "View Details")}
        </Button>
      </div>
    </article>
  );
}