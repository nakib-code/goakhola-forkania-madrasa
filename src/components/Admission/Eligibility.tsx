const Eligibility = () => {
  return (
    <section className="bg-muted/50 py-16">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-3xl font-bold">ভর্তির যোগ্যতা</h2>

        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {[
            ["৬ষ্ঠ শ্রেণি", "৫ম শ্রেণি উত্তীর্ণ"],
            ["৭ম শ্রেণি", "৬ষ্ঠ শ্রেণি উত্তীর্ণ"],
            ["৮ম শ্রেণি", "৭ম শ্রেণি উত্তীর্ণ"],
            ["৯ম শ্রেণি", "৮ম শ্রেণি উত্তীর্ণ"],
          ].map(([className, requirement]) => (
            <div
              key={className}
              className="rounded-xl bg-background p-6 shadow-sm"
            >
              <h3 className="text-xl font-semibold">{className}</h3>
              <p className="mt-2 text-muted-foreground">
                {requirement}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Eligibility;