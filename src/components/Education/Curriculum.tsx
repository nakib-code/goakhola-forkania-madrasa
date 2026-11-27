import { BookMarked } from "lucide-react";

const curriculum = [
  {
    level: "ইবতেদায়ী",
    subjects: "কুরআন শিক্ষা, আরবি, বাংলা, গণিত ও প্রাথমিক সাধারণ শিক্ষা",
  },
  {
    level: "দাখিল",
    subjects: "কুরআন, হাদিস, ফিকহ, বাংলা, English, গণিত, বিজ্ঞান ও ICT",
  },
  {
    level: "আলিম",
    subjects: "তাফসির, হাদিস, ফিকহ, আরবি, বাংলা, English ও প্রয়োজনীয় সাধারণ বিষয়",
  },
  {
    level: "ফাজিল",
    subjects: "উচ্চতর ইসলামী শিক্ষা ও সংশ্লিষ্ট বিষয়সমূহ",
  },
  {
    level: "কামিল",
    subjects: "উচ্চতর ইসলামী ও বিশেষায়িত শিক্ষা",
  },
];

export function Curriculum() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-common">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
            <BookMarked className="h-6 w-6 text-primary" />
          </div>

          <div>
            <p className="text-sm font-semibold text-primary">
              পাঠ্যক্রম
            </p>

            <h2 className="text-3xl font-bold">
              বিষয় ও পাঠ্যক্রম
            </h2>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border">
          {curriculum.map((item, index) => (
            <div
              key={item.level}
              className={`grid gap-2 p-5 md:grid-cols-[180px_1fr] ${
                index !== curriculum.length - 1
                  ? "border-b"
                  : ""
              }`}
            >
              <h3 className="font-bold">{item.level}</h3>

              <p className="text-sm leading-6 text-muted-foreground">
                {item.subjects}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}