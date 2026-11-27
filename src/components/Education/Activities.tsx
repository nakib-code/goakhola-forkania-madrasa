import {
  Dumbbell,
  MessageSquare,
  PenTool,
  Trophy,
} from "lucide-react";

const activities = [
  {
    icon: Dumbbell,
    title: "ক্রীড়া",
    description: "শিক্ষার্থীদের শারীরিক ও মানসিক বিকাশে খেলাধুলা।",
  },
  {
    icon: MessageSquare,
    title: "বক্তৃতা ও বিতর্ক",
    description: "যোগাযোগ ও আত্মবিশ্বাস বৃদ্ধির জন্য বিভিন্ন আয়োজন।",
  },
  {
    icon: PenTool,
    title: "রচনা ও কুইজ",
    description: "জ্ঞান ও সৃজনশীলতা বৃদ্ধিতে প্রতিযোগিতামূলক কার্যক্রম।",
  },
  {
    icon: Trophy,
    title: "ইসলামী প্রতিযোগিতা",
    description: "কুরআন, হাদিস ও ইসলামী জ্ঞানভিত্তিক প্রতিযোগিতা।",
  },
];

export function Activities() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-common">
        <div className="text-center">
          <p className="text-sm font-semibold text-primary">
            সহশিক্ষা কার্যক্রম
          </p>

          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            শ্রেণিকক্ষের বাইরেও শেখা
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {activities.map((activity) => {
            const Icon = activity.icon;

            return (
              <div
                key={activity.title}
                className="rounded-2xl border p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>

                <h3 className="mt-5 font-bold">{activity.title}</h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {activity.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}