"use client";

import { useLanguage } from "@/providers/language-provider";

const DATES = [
  { bnTitle: "আবেদন শুরু", enTitle: "Applications Open", bnDate: "১ ডিসেম্বর ২০২৬", enDate: "1 Dec 2026" },
  { bnTitle: "আবেদন শেষ", enTitle: "Application Deadline", bnDate: "২৫ ডিসেম্বর ২০২৬", enDate: "25 Dec 2026" },
  { bnTitle: "ভর্তি পরীক্ষা", enTitle: "Admission Test", bnDate: "২৮ ডিসেম্বর ২০২৬", enDate: "28 Dec 2026" },
  { bnTitle: "ফলাফল প্রকাশ", enTitle: "Result Publication", bnDate: "৩০ ডিসেম্বর ২০২৬", enDate: "30 Dec 2026" },
];

const ImportantDates = () => {
  const { t, isBn } = useLanguage();

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-3xl font-bold">
          {t("গুরুত্বপূর্ণ তারিখ", "Important Dates")}
        </h2>

        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {DATES.map((item) => (
            <div key={item.enTitle} className="rounded-xl border p-6">
              <p className="text-sm text-muted-foreground">
                {isBn ? item.bnTitle : item.enTitle}
              </p>
              <h3 className="mt-2 text-lg font-semibold">
                {isBn ? item.bnDate : item.enDate}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImportantDates;