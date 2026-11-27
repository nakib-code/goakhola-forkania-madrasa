const faqs = [
  {
    question: "ভর্তি আবেদন কীভাবে করব?",
    answer:
      "অনলাইন আবেদন ফর্ম পূরণ করে অথবা মাদ্রাসার ভর্তি অফিসে যোগাযোগ করে আবেদন করতে পারবেন।",
  },
  {
    question: "ভর্তি পরীক্ষা কবে হবে?",
    answer:
      "ভর্তি পরীক্ষার নির্ধারিত তারিখ গুরুত্বপূর্ণ তারিখ অংশে উল্লেখ করা হয়েছে।",
  },
  {
    question: "ভর্তির জন্য কী কী কাগজপত্র লাগবে?",
    answer:
      "জন্ম নিবন্ধন, পূর্ববর্তী প্রতিষ্ঠানের সনদ, ছবি এবং প্রয়োজনীয় অন্যান্য কাগজপত্র লাগবে।",
  },
];

const FAQ = () => {
  return (
    <section className="bg-muted/50 py-16">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="text-center text-3xl font-bold">
          সাধারণ প্রশ্ন (FAQ)
        </h2>

        <div className="mt-8 space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl bg-background p-5"
            >
              <summary className="cursor-pointer font-semibold">
                {faq.question}
              </summary>

              <p className="mt-3 text-muted-foreground">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;