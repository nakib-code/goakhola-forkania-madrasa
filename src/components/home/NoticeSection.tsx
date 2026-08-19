import Link from "next/link";
import { ArrowRight, CalendarDays, Pin } from "lucide-react";

const notices = [
  {
    id: 1,
    title: "২০২৬ শিক্ষাবর্ষে ভর্তি বিজ্ঞপ্তি",
    description:
      "নতুন শিক্ষাবর্ষে বিভিন্ন শ্রেণিতে ভর্তি কার্যক্রম শুরু হয়েছে।",
    date: "১৮ আগস্ট ২০২৬",
    category: "ভর্তি",
    isNew: true,
  },
  {
    id: 2,
    title: "বার্ষিক পরীক্ষার সময়সূচি",
    description:
      "২০২৬ সালের বার্ষিক পরীক্ষার সময়সূচি প্রকাশ করা হয়েছে।",
    date: "১৫ আগস্ট ২০২৬",
    category: "পরীক্ষা",
    isNew: false,
  },
  {
    id: 3,
    title: "সাপ্তাহিক ছুটির বিজ্ঞপ্তি",
    description:
      "মাদরাসার সাপ্তাহিক ছুটি ও নির্ধারিত কার্যক্রম সম্পর্কে বিজ্ঞপ্তি।",
    date: "১২ আগস্ট ২০২৬",
    category: "সাধারণ",
    isNew: false,
  },
  {
    id: 4,
    title: "অভিভাবক সমাবেশের বিজ্ঞপ্তি",
    description:
      "শিক্ষার্থীদের শিক্ষা ও অগ্রগতি নিয়ে অভিভাবক সমাবেশ অনুষ্ঠিত হবে।",
    date: "১০ আগস্ট ২০২৬",
    category: "সমাবেশ",
    isNew: false,
  },
];

export function NoticeSection() {
  return (
    <section className="container-common overflow-hidden py-8 md:py-16">
      <div>
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary sm:px-4 sm:py-1.5 sm:text-sm">
              <Pin className="h-3.5 w-3.5" />
              নোটিশ
            </span>

            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:mt-4 sm:text-3xl lg:text-4xl">
              গুরুত্বপূর্ণ{" "}
              <span className="text-primary">নোটিশ ও ঘোষণা</span>
            </h2>

            <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              গোয়াখোলা ফোরকানিয়া মাদ্রাসার সর্বশেষ নোটিশ, বিজ্ঞপ্তি ও
              গুরুত্বপূর্ণ ঘোষণা এখানে পাওয়া যাবে।
            </p>
          </div>

          {/* Desktop Button */}
          <Link
            href="/notices"
            className="hidden shrink-0 items-center gap-2 text-sm font-medium text-primary hover:underline sm:inline-flex"
          >
            সব নোটিশ দেখুন
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Notice List */}
        <div className="space-y-3 sm:space-y-4">
          {notices.map((notice) => (
            <Link
              key={notice.id}
              href={`/notices/${notice.id}`}
              className="group block rounded-2xl border bg-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-5"
            >
              <div className="flex items-start gap-3 sm:gap-5">
                {/* Date */}
                <div className="hidden shrink-0 flex-col items-center justify-center rounded-xl bg-primary/10 px-4 py-3 text-center sm:flex">
                  <CalendarDays className="mb-1 h-5 w-5 text-primary" />

                  <span className="text-xs font-medium text-primary">
                    {notice.date}
                  </span>
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                      {notice.category}
                    </span>

                    {notice.isNew && (
                      <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">
                        নতুন
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 text-sm font-semibold sm:text-base">
                    {notice.title}
                  </h3>

                  <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground sm:text-sm sm:leading-6">
                    {notice.description}
                  </p>

                  {/* Mobile Date */}
                  <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground sm:hidden">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {notice.date}
                  </div>
                </div>

                {/* Arrow */}
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted transition-all group-hover:bg-primary group-hover:text-primary-foreground">
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile Button */}
        <div className="mt-6 flex justify-center sm:hidden">
          <Link
            href="/notices"
            className="inline-flex h-11 items-center gap-2 rounded-xl border px-5 text-sm font-medium transition-colors hover:bg-muted"
          >
            সব নোটিশ দেখুন
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}