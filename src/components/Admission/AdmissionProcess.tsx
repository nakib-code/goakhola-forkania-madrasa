"use client";

import { useLanguage } from "@/providers/language-provider";

const steps = [
  { bn: "ভর্তি আবেদন", en: "Submit Application" },
  { bn: "কাগজপত্র যাচাই", en: "Document Verification" },
  { bn: "ভর্তি পরীক্ষা", en: "Admission Test" },
  { bn: "চূড়ান্ত ভর্তি", en: "Final Enrollment" },
];

const AdmissionProcess = () => {
  const { t, isBn } = useLanguage();

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-3xl font-bold">
          {t("ভর্তি প্রক্রিয়া", "Admission Process")}
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.en} className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white">
                {index + 1}
              </div>

              <h3 className="mt-4 font-semibold">
                {isBn ? step.bn : step.en}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdmissionProcess;