"use client";

import { useLanguage } from "@/providers/language-provider";

const documents = [
  { bn: "জন্ম নিবন্ধনের কপি", en: "Copy of Birth Registration Certificate" },
  { bn: "পূর্ববর্তী প্রতিষ্ঠানের সনদ", en: "Previous Institution Transfer Certificate" },
  { bn: "সর্বশেষ পরীক্ষার ফলাফল", en: "Latest Academic Marksheet / Result" },
  { bn: "২ কপি পাসপোর্ট সাইজ ছবি", en: "2 Passport-Size Photographs" },
  { bn: "অভিভাবকের NID-এর কপি", en: "Copy of Guardian's National ID (NID)" },
];

const RequiredDocuments = () => {
  const { t, isBn } = useLanguage();

  return (
    <section className="bg-muted/50 py-16">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="text-3xl font-bold">
          {t("প্রয়োজনীয় কাগজপত্র", "Required Documents")}
        </h2>

        <ul className="mt-8 space-y-4">
          {documents.map((document) => (
            <li
              key={document.en}
              className="rounded-lg bg-background p-4 shadow-sm"
            >
              ✓ {isBn ? document.bn : document.en}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default RequiredDocuments;