import { BookOpen, Heart, Lightbulb, ShieldCheck } from "lucide-react";

const philosophy = [
  {
    icon: BookOpen,
    title: "দ্বীনি মূল্যবোধ",
    description:
      "কুরআন ও সুন্নাহর আলোকে শিক্ষার্থীদের দ্বীনি জ্ঞান ও মূল্যবোধ গড়ে তোলা।",
  },
  {
    icon: Lightbulb,
    title: "মানসম্মত শিক্ষা",
    description:
      "শিক্ষার্থীদের প্রয়োজন অনুযায়ী মানসম্মত ও কার্যকর শিক্ষা প্রদান।",
  },
  {
    icon: Heart,
    title: "নৈতিক শিক্ষা",
    description:
      "সততা, আদব-আখলাক, শৃঙ্খলা ও মানবিক মূল্যবোধের বিকাশ ঘটানো।",
  },
  {
    icon: ShieldCheck,
    title: "দক্ষতা অর্জন",
    description:
      "আধুনিক জ্ঞান ও প্রয়োজনীয় দক্ষতার মাধ্যমে ভবিষ্যতের জন্য প্রস্তুত করা।",
  },
];

export function EducationPhilosophy() {
  return (
    <section className="bg-muted/40 py-16 md:py-20">
      <div className="container-common">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-primary">
            আমাদের শিক্ষা দর্শন
          </p>

          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            শিক্ষার মাধ্যমে মানুষ গড়াই আমাদের লক্ষ্য
          </h2>

          <p className="mt-4 leading-7 text-muted-foreground">
            জ্ঞান, নৈতিকতা ও দক্ষতার সমন্বয়ে শিক্ষার্থীদের
            ভবিষ্যতের জন্য প্রস্তুত করাই আমাদের শিক্ষা দর্শন।
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {philosophy.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl bg-background p-6 shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>

                <h3 className="mt-5 font-bold">{item.title}</h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}