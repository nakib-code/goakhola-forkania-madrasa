"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  FileText,
  X,
} from "lucide-react";
import { Button } from "../ui/button";
import { useLanguage } from "@/providers/language-provider";

const PAGE_SIZE = 4;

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

interface NoticeListProps {
  search?: string;
  onSearchChange?: (value: string) => void;
}

export function NoticeList({ search: controlledSearch, onSearchChange }: NoticeListProps = {}) {
  const { t, isBn } = useLanguage();
  const [activeCategory, setActiveCategory] =
    useState<NoticeCategory>("সকল");
  const [internalSearch, setInternalSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);

  const search = controlledSearch ?? internalSearch;
  const setSearch = (val: string) => {
    if (onSearchChange) {
      onSearchChange(val);
    } else {
      setInternalSearch(val);
    }
    setCurrentPage(1);
  };

  useEffect(() => {
    if (!selectedNotice) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedNotice(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedNotice]);

  const filteredNotices = notices.filter((notice) => {
    const matchesCategory =
      activeCategory === "সকল" ||
      notice.category === activeCategory;

    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      notice.title.toLowerCase().includes(q) ||
      notice.titleEn.toLowerCase().includes(q) ||
      notice.description.toLowerCase().includes(q) ||
      notice.descriptionEn.toLowerCase().includes(q);

    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.max(1, Math.ceil(filteredNotices.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedNotices = filteredNotices.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  return (
    <section className="pb-16 md:pb-20">
      <div className="container-common">
        {/* Category Filter */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category.key}
              type="button"
              onClick={() => {
                setActiveCategory(category.key);
                setCurrentPage(1);
              }}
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
          {(search.trim() || activeCategory !== "সকল") && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearch("");
                setActiveCategory("সকল");
                setCurrentPage(1);
              }}
            >
              {t("ফিল্টার রিসেট", "Reset Filters")}
            </Button>
          )}
        </div>

        {/* Notice Cards */}
        <div className="grid gap-5">
          {paginatedNotices.length > 0 ? (
            paginatedNotices.map((notice) => (
              <NoticeCard
                key={notice.id}
                notice={notice}
                isBn={isBn}
                t={t}
                onViewDetails={() => setSelectedNotice(notice)}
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

        {/* Pagination — only shown when items span multiple pages */}
        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              aria-label={t("পূর্ববর্তী পাতা", "Previous page")}
              className="rounded-xl"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
              (pageNum) => (
                <Button
                  key={pageNum}
                  type="button"
                  variant={pageNum === safePage ? "default" : "outline"}
                  onClick={() => setCurrentPage(pageNum)}
                  className="rounded-xl"
                >
                  {pageNum}
                </Button>
              ),
            )}

            <Button
              type="button"
              variant="outline"
              size="icon"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              aria-label={t("পরবর্তী পাতা", "Next page")}
              className="rounded-xl"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>

      {/* Bilingual Notice Detail Modal */}
      {selectedNotice && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setSelectedNotice(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="notice-modal-title"
        >
          <div
            className="w-full max-w-lg rounded-2xl border bg-background p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b pb-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    {isBn
                      ? selectedNotice.category
                      : CATEGORY_EN[selectedNotice.category]}
                  </span>
                  {selectedNotice.important && (
                    <span className="rounded-full bg-destructive/10 px-3 py-1 text-xs font-medium text-destructive">
                      {t("গুরুত্বপূর্ণ", "Important")}
                    </span>
                  )}
                </div>
                <h3
                  id="notice-modal-title"
                  className="text-xl font-bold leading-snug"
                >
                  {isBn ? selectedNotice.title : selectedNotice.titleEn}
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <CalendarDays className="h-3.5 w-3.5" />
                  <span>
                    {isBn ? selectedNotice.date : selectedNotice.dateEn}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNotice(null)}
                aria-label={t("বন্ধ করুন", "Close")}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="py-5 text-sm leading-7 text-muted-foreground">
              {isBn ? selectedNotice.description : selectedNotice.descriptionEn}
            </div>

            <div className="flex justify-end border-t pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setSelectedNotice(null)}
                className="rounded-xl"
              >
                {t("বন্ধ করুন", "Close")}
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function NoticeCard({
  notice,
  isBn,
  t,
  onViewDetails,
}: {
  notice: Notice;
  isBn: boolean;
  t: (bn: string, en: string) => string;
  onViewDetails: () => void;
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
          type="button"
          variant="outline"
          onClick={onViewDetails}
          className="w-full rounded-xl md:w-auto"
        >
          {t("বিস্তারিত দেখুন", "View Details")}
        </Button>
      </div>
    </article>
  );
}