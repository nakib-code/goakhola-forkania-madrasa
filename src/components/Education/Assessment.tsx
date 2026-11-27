const assessments = [
  "নিয়মিত Class Test",
  "মাসিক মূল্যায়ন",
  "অর্ধবার্ষিক পরীক্ষা",
  "বার্ষিক পরীক্ষা",
];

export function Assessment() {
  return (
    <section className="bg-muted/40 py-16 md:py-20">
      <div className="container-common">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-primary">
            মূল্যায়ন পদ্ধতি
          </p>

          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            শিক্ষার্থীর অগ্রগতি মূল্যায়ন
          </h2>
        </div>

        <div className="mx-auto mt-10 max-w-4xl">
          <div className="grid gap-4 md:grid-cols-4">
            {assessments.map((assessment, index) => (
              <div
                key={assessment}
                className="rounded-2xl bg-background p-6 text-center"
              >
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {index + 1}
                </div>

                <h3 className="mt-4 text-sm font-semibold">
                  {assessment}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}