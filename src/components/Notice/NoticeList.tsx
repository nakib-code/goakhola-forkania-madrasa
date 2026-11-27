"use client";

import { useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  FileText,
} from "lucide-react";
import { Button } from "../ui/button";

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
  description: string;
  date: string;
  category: NoticeCategory;
  important?: boolean;
};

const categories: NoticeCategory[] = [
  "সকল",
  "ভর্তি",
  "পরীক্ষা",
  "ছুটি",
  "ফলাফল",
  "অন্যান্য",
];

const notices: Notice[] = [
  {
    id: 1,
    title: "২০২৬ শিক্ষাবর্ষে ভর্তি বিজ্ঞপ্তি",
    description:
      "২০২৬ শিক্ষাবর্ষে বিভিন্ন শ্রেণিতে ভর্তি কার্যক্রম শুরু হয়েছে। আগ্রহী শিক্ষার্থীদের নির্ধারিত সময়ের মধ্যে আবেদন করার জন্য অনুরোধ করা হলো।",
    date: "২৮ আগস্ট ২০২৬",
    category: "ভর্তি",
    important: true,
  },
  {
    id: 2,
    title: "বার্ষিক পরীক্ষার সময়সূচি",
    description:
      "২০২৬ সালের বার্ষিক পরীক্ষার সময়সূচি প্রকাশ করা হয়েছে। সকল শিক্ষার্থীকে নির্ধারিত সময় অনুযায়ী পরীক্ষায় অংশগ্রহণ করতে হবে।",
    date: "২৫ আগস্ট ২০২৬",
    category: "পরীক্ষা",
  },
  {
    id: 3,
    title: "মাদ্রাসা বন্ধ সংক্রান্ত নোটিশ",
    description:
      "বিশেষ কারণে আগামীকাল মাদ্রাসার সকল শ্রেণির পাঠদান কার্যক্রম বন্ধ থাকবে।",
    date: "২২ আগস্ট ২০২৬",
    category: "ছুটি",
  },
  {
    id: 4,
    title: "অর্ধবার্ষিক পরীক্ষার ফলাফল",
    description:
      "অর্ধবার্ষিক পরীক্ষার ফলাফল প্রকাশ করা হয়েছে। শিক্ষার্থীরা নিজ নিজ ফলাফল অফিস থেকে সংগ্রহ করতে পারবে।",
    date: "১৮ আগস্ট ২০২৬",
    category: "ফলাফল",
  },
  {
    id: 5,
    title: "অভিভাবক সমাবেশ",
    description:
      "শিক্ষার্থীদের পড়াশোনা ও সার্বিক অগ্রগতি নিয়ে আলোচনা করার জন্য অভিভাবক সমাবেশের আয়োজন করা হয়েছে।",
    date: "১৫ আগস্ট ২০২৬",
    category: "অন্যান্য",
  },
  {
    id: 6,
    title: "নতুন ক্লাস রুটিন প্রকাশ",
    description:
      "নতুন শিক্ষাবর্ষের ক্লাস রুটিন প্রকাশ করা হয়েছে। সকল শিক্ষার্থীকে নিয়মিত রুটিন অনুসরণ করার নির্দেশ দেওয়া হলো।",
    date: "১০ আগস্ট ২০২৬",
    category: "অন্যান্য",
  },
];

export function NoticeList() {
  const [activeCategory, setActiveCategory] =
    useState<NoticeCategory>("সকল");

  const [search, setSearch] = useState("");

  const filteredNotices = notices.filter((notice) => {
    const matchesCategory =
      activeCategory === "সকল" ||
      notice.category === activeCategory;

    const matchesSearch =
      notice.title.toLowerCase().includes(search.toLowerCase()) ||
      notice.description
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="pb-16 md:pb-20">
      <div className="container-common">
        {/* Search for mobile / controlled search */}
        <div className="relative mb-6 md:hidden">
          <input
            type="text"
            placeholder="নোটিশ খুঁজুন..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-12 w-full rounded-xl border bg-background px-4 text-sm outline-none focus:border-primary"
          />
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Result Count */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold md:text-2xl">
              সাম্প্রতিক নোটিশ
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              মোট {filteredNotices.length}টি নোটিশ পাওয়া গেছে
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
              />
            ))
          ) : (
            <div className="rounded-2xl border py-16 text-center">
              <FileText className="mx-auto h-10 w-10 text-muted-foreground" />

              <h3 className="mt-4 font-semibold">
                কোনো নোটিশ পাওয়া যায়নি
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                অন্য কোনো শব্দ বা category দিয়ে চেষ্টা করুন।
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

function NoticeCard({ notice }: { notice: Notice }) {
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
              {notice.category}
            </span>

            {notice.important && (
              <span className="rounded-full bg-destructive/10 px-3 py-1 text-xs font-medium text-destructive">
                গুরুত্বপূর্ণ
              </span>
            )}
          </div>

          <h3 className="mt-3 text-lg font-bold transition group-hover:text-primary">
            {notice.title}
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
            {notice.description}
          </p>

          <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
            <CalendarDays className="h-4 w-4" />
            {notice.date}
          </div>
        </div>

        {/* Action */}
        <Button
          variant="outline"
          className="w-full rounded-xl md:w-auto"
        >
          বিস্তারিত দেখুন
        </Button>
      </div>
    </article>
  );
}