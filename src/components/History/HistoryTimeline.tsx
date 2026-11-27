import {
  Award,
  Building2,
  GraduationCap,
  Landmark,
  School,
} from "lucide-react";

const timeline = [
  {
    year: "১৯৮৫",
    title: "মাদ্রাসার প্রতিষ্ঠা",
    description:
      "দ্বীনি শিক্ষা ও নৈতিক মূল্যবোধের প্রসারের উদ্দেশ্যে আমাদের মাদ্রাসার যাত্রা শুরু হয়।",
    icon: Landmark,
  },
  {
    year: "১৯৯৫",
    title: "অবকাঠামোর উন্নয়ন",
    description:
      "শিক্ষার্থীদের জন্য নতুন শ্রেণিকক্ষ ও প্রয়োজনীয় শিক্ষা অবকাঠামো যুক্ত করা হয়।",
    icon: Building2,
  },
  {
    year: "২০০৫",
    title: "দাখিল শিক্ষা কার্যক্রম",
    description:
      "মাধ্যমিক পর্যায়ের শিক্ষার সুযোগ সম্প্রসারিত করা হয় এবং দাখিল পর্যায়ে শিক্ষা কার্যক্রম পরিচালিত হয়।",
    icon: School,
  },
  {
    year: "২০১৫",
    title: "উচ্চতর শিক্ষা কার্যক্রম",
    description:
      "উচ্চতর দ্বীনি ও সাধারণ শিক্ষার সুযোগ আরও বিস্তৃত করা হয়।",
    icon: GraduationCap,
  },
  {
    year: "২০২৫",
    title: "আধুনিকায়নের উদ্যোগ",
    description:
      "প্রযুক্তিনির্ভর শিক্ষা ও আধুনিক শিক্ষাদান পদ্ধতির মাধ্যমে শিক্ষা কার্যক্রমকে আরও উন্নত করার উদ্যোগ নেওয়া হয়।",
    icon: Award,
  },
];

export function HistoryTimeline() {
  return (
    <section
      id="timeline"
      className="py-16 md:py-24"
    >
      <div className="container-common">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-primary">
            সময়ের সাথে অগ্রযাত্রা
          </p>

          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            আমাদের গুরুত্বপূর্ণ মাইলফলক
          </h2>

          <p className="mt-4 leading-7 text-muted-foreground">
            প্রতিষ্ঠার পর থেকে বিভিন্ন গুরুত্বপূর্ণ ধাপ অতিক্রম
            করে আমাদের প্রতিষ্ঠান আজকের অবস্থানে পৌঁছেছে।
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mx-auto mt-14 max-w-4xl">
          {/* Line */}
          <div className="absolute left-5 top-0 h-full w-px bg-border md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-10 md:space-y-0">
            {timeline.map((item, index) => {
              const Icon = item.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={item.year}
                  className="relative md:grid md:grid-cols-2 md:gap-12"
                >
                  {/* Timeline Icon */}
                  <div className="absolute left-5 top-0 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-4 border-background bg-primary text-primary-foreground md:left-1/2">
                    <Icon className="h-4 w-4" />
                  </div>

                  {/* Content */}
                  <div
                    className={`pl-12 md:pb-14 md:pl-0 ${
                      isEven
                        ? "md:col-start-1 md:text-right"
                        : "md:col-start-2 md:text-left"
                    }`}
                  >
                    <div
                      className={`max-w-md rounded-2xl border bg-background p-6 shadow-sm ${
                        isEven
                          ? "md:ml-auto"
                          : "md:mr-auto"
                      }`}
                    >
                      <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-sm font-bold text-primary">
                        {item.year}
                      </span>

                      <h3 className="mt-4 text-xl font-bold">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}