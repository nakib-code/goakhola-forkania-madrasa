const documents = [
  "জন্ম নিবন্ধনের কপি",
  "পূর্ববর্তী প্রতিষ্ঠানের সনদ",
  "সর্বশেষ পরীক্ষার ফলাফল",
  "২ কপি পাসপোর্ট সাইজ ছবি",
  "অভিভাবকের NID-এর কপি",
];

const RequiredDocuments = () => {
  return (
    <section className="bg-muted/50 py-16">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="text-3xl font-bold">প্রয়োজনীয় কাগজপত্র</h2>

        <ul className="mt-8 space-y-4">
          {documents.map((document) => (
            <li
              key={document}
              className="rounded-lg bg-background p-4 shadow-sm"
            >
              ✓ {document}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default RequiredDocuments;