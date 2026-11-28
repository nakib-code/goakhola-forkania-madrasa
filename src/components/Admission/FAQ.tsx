"use client";

import { useLanguage } from "@/providers/language-provider";

const faqs = [
  {
    question: "ভর্তি আবেদন কীভাবে করব?",
    questionEn: "How do I apply for admission?",
    answer:
      "অনলাইন আবেদন ফর্ম পূরণ করে অথবা মাদ্রাসার ভর্তি অফিসে যোগাযোগ করে আবেদন করতে পারবেন।",
    answerEn:
      "You can apply online using the admission form or by visiting the institution's admission office.",
  },
  {
    question: "ভর্তি পরীক্ষা কবে হবে?",
    questionEn: "When is the admission test held?",
    answer:
      "ভর্তি পরীক্ষার নির্ধারিত তারিখ গুরুত্বপূর্ণ তারিখ অংশে উল্লেখ করা হয়েছে।",
    answerEn:
      "Scheduled admission test dates are listed in the Important Dates section above.",
  },
  {
    question: "ভর্তির জন্য কী কী কাগজপত্র লাগবে?",
    questionEn: "What documents are required for admission?",
    answer:
      "জন্ম নিবন্ধন, পূর্ববর্তী প্রতিষ্ঠানের সনদ, ছবি এবং প্রয়োজনীয় অন্যান্য কাগজপত্র লাগবে।",
    answerEn:
      "Birth registration certificate, previous institution TC, passport photos, and guardian NID copy are required.",
  },
];

const FAQ = () => {
  const { t, isBn } = useLanguage();

  return (
    <section className="bg-muted/50 py-16">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="text-center text-3xl font-bold">
          {t("সাধারণ প্রশ্ন (FAQ)", "Frequently Asked Questions")}
        </h2>

        <div className="mt-8 space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.questionEn}
              className="group rounded-xl bg-background p-5"
            >
              <summary className="cursor-pointer font-semibold">
                {isBn ? faq.question : faq.questionEn}
              </summary>

              <p className="mt-3 text-muted-foreground">
                {isBn ? faq.answer : faq.answerEn}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;