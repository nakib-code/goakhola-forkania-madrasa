const ImportantDates = () => {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-3xl font-bold">গুরুত্বপূর্ণ তারিখ</h2>

        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {[
            ["আবেদন শুরু", "১ ডিসেম্বর ২০২৬"],
            ["আবেদন শেষ", "২৫ ডিসেম্বর ২০২৬"],
            ["ভর্তি পরীক্ষা", "২৮ ডিসেম্বর ২০২৬"],
            ["ফলাফল প্রকাশ", "৩০ ডিসেম্বর ২০২৬"],
          ].map(([title, date]) => (
            <div
              key={title}
              className="rounded-xl border p-6"
            >
              <p className="text-sm text-muted-foreground">{title}</p>
              <h3 className="mt-2 text-lg font-semibold">{date}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImportantDates;