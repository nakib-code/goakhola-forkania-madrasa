const fees = [
  ["ভর্তি ফি", "৳ ৫,০০০"],
  ["মাসিক বেতন", "৳ ১,৫০০"],
  ["পরীক্ষার ফি", "৳ ৫০০"],
  ["অন্যান্য", "৳ ৩০০"],
];

const FeeStructure = () => {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-4xl px-4">
        <h2 className="text-3xl font-bold">ভর্তি ফি</h2>

        <div className="mt-8 overflow-hidden rounded-xl border">
          {fees.map(([name, amount]) => (
            <div
              key={name}
              className="flex justify-between border-b p-5 last:border-0"
            >
              <span>{name}</span>
              <span className="font-semibold">{amount}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeeStructure;