const steps = [
  "ভর্তি আবেদন",
  "কাগজপত্র যাচাই",
  "ভর্তি পরীক্ষা",
  "চূড়ান্ত ভর্তি",
];

const AdmissionProcess = () => {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-3xl font-bold">ভর্তি প্রক্রিয়া</h2>

        <div className="mt-10 grid gap-6 md:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step} className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white">
                {index + 1}
              </div>

              <h3 className="mt-4 font-semibold">{step}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdmissionProcess;