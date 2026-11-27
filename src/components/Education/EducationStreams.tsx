import { BookOpen, GraduationCap } from "lucide-react";

const streams = [
  {
    icon: BookOpen,
    title: "দ্বীনি শিক্ষা",
    description:
      "কুরআন, হাদিস, ফিকহ, আকাইদ, আরবি ভাষা ও ইসলামী জ্ঞানের মাধ্যমে শিক্ষার্থীদের দ্বীনি ভিত্তি মজবুত করা।",
    subjects: [
      "কুরআন শিক্ষা",
      "হাদিস",
      "ফিকহ",
      "আকাইদ",
      "আরবি ভাষা",
      "ইসলামী ইতিহাস",
    ],
  },
  {
    icon: GraduationCap,
    title: "সাধারণ শিক্ষা",
    description:
      "প্রয়োজনীয় সাধারণ ও আধুনিক বিষয়গুলোর মাধ্যমে শিক্ষার্থীদের জ্ঞান ও দক্ষতা বৃদ্ধি করা।",
    subjects: [
      "বাংলা",
      "English",
      "গণিত",
      "বিজ্ঞান",
      "ICT",
      "সামাজিক বিজ্ঞান",
    ],
  },
];

export function EducationStreams() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-common">
        <div className="text-center">
          <p className="text-sm font-semibold text-primary">
            শিক্ষার ধারা
          </p>

          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            দ্বীনি ও সাধারণ শিক্ষার সমন্বয়
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {streams.map((stream) => {
            const Icon = stream.icon;

            return (
              <div
                key={stream.title}
                className="rounded-3xl border p-7 md:p-8"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                  <Icon className="h-7 w-7 text-primary" />
                </div>

                <h3 className="mt-5 text-2xl font-bold">
                  {stream.title}
                </h3>

                <p className="mt-3 leading-7 text-muted-foreground">
                  {stream.description}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {stream.subjects.map((subject) => (
                    <div
                      key={subject}
                      className="rounded-lg bg-muted/50 px-4 py-3 text-sm font-medium"
                    >
                      ✓ {subject}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}