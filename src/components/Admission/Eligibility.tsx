"use client";

import { useLanguage } from "@/providers/language-provider";

const ELIGIBILITY_ITEMS = [
  { bnClass: "৬ষ্ঠ শ্রেণি", enClass: "Class 6", bnReq: "৫ম শ্রেণি উত্তীর্ণ", enReq: "Passed Class 5" },
  { bnClass: "৭ম শ্রেণি", enClass: "Class 7", bnReq: "৬ষ্ঠ শ্রেণি উত্তীর্ণ", enReq: "Passed Class 6" },
  { bnClass: "৮ম শ্রেণি", enClass: "Class 8", bnReq: "৭ম শ্রেণি উত্তীর্ণ", enReq: "Passed Class 7" },
  { bnClass: "৯ম শ্রেণি", enClass: "Class 9", bnReq: "৮ম শ্রেণি উত্তীর্ণ", enReq: "Passed Class 8" },
];

const Eligibility = () => {
  const { t, isBn } = useLanguage();

  return (
    <section className="bg-muted/50 py-16">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-3xl font-bold">
          {t("ভর্তির যোগ্যতা", "Admission Eligibility")}
        </h2>

        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {ELIGIBILITY_ITEMS.map((item) => (
            <div
              key={item.enClass}
              className="rounded-xl bg-background p-6 shadow-sm"
            >
              <h3 className="text-xl font-semibold">
                {isBn ? item.bnClass : item.enClass}
              </h3>
              <p className="mt-2 text-muted-foreground">
                {isBn ? item.bnReq : item.enReq}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Eligibility;