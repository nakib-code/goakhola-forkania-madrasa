import { Heart, BookOpen, ShieldCheck, Users } from "lucide-react";

const values = [
  {
    icon: BookOpen,
    title: "জ্ঞান",
    description: "সঠিক ও মানসম্মত জ্ঞান অর্জনে উৎসাহিত করা।",
  },
  {
    icon: Heart,
    title: "নৈতিকতা",
    description: "সততা, আদব-আখলাক ও উত্তম চরিত্র গঠন।",
  },
  {
    icon: ShieldCheck,
    title: "শৃঙ্খলা",
    description: "নিয়মানুবর্তিতা ও দায়িত্ববোধ তৈরি করা।",
  },
  {
    icon: Users,
    title: "মানবিকতা",
    description: "সমাজ ও মানুষের প্রতি দায়িত্বশীল হতে শেখানো।",
  },
];

export function CoreValues() {
  return (
    <section className="bg-muted/40 py-16 md:py-20">
      <div className="container-common">
        <div className="text-center">
          <p className="text-sm font-semibold text-primary">
            আমাদের মূল্যবোধ
          </p>

          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            যে মূল্যবোধ আমাদের পথ দেখায়
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <div
                key={value.title}
                className="rounded-2xl bg-background p-6 text-center shadow-sm"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>

                <h3 className="mt-4 font-bold">{value.title}</h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}