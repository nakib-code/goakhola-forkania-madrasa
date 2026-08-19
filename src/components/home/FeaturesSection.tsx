import {
  BookOpen,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "দ্বীনি ও নৈতিক শিক্ষা",
    description:
      "কুরআন-সুন্নাহর আলোকে শিক্ষার্থীদের দ্বীনি জ্ঞান ও নৈতিক মূল্যবোধ গড়ে তোলা।",
  },
  {
    icon: GraduationCap,
    title: "মানসম্মত পাঠদান",
    description:
      "শিক্ষার্থীদের প্রয়োজন অনুযায়ী সুন্দর ও কার্যকর পাঠদানের মাধ্যমে জ্ঞান অর্জনে সহায়তা করা।",
  },
  {
    icon: Users,
    title: "অভিজ্ঞ শিক্ষক মণ্ডলী",
    description:
      "শিক্ষার্থীদের প্রতি যত্নশীল ও দায়িত্বশীল শিক্ষক মণ্ডলীর মাধ্যমে পাঠদান।",
  },
  {
    icon: ShieldCheck,
    title: "নিরাপদ শিক্ষার পরিবেশ",
    description:
      "শিক্ষার্থীদের জন্য সুন্দর, সুশৃঙ্খল ও নিরাপদ শিক্ষার পরিবেশ নিশ্চিত করা।",
  },
  {
    icon: Sparkles,
    title: "চরিত্র গঠন",
    description:
      "সততা, শৃঙ্খলা, দায়িত্ববোধ ও উত্তম চরিত্র গঠনে শিক্ষার্থীদের উৎসাহিত করা।",
  },
  {
    icon: HeartHandshake,
    title: "মানবিক মূল্যবোধ",
    description:
      "সহমর্মিতা, পারস্পরিক সম্মান ও সমাজের প্রতি দায়িত্ববোধ গড়ে তোলার চেষ্টা করা।",
  },
];

export function FeaturesSection() {
  return (
    <section className="container-common overflow-hidden py-8 md:py-16">
      <div >
        {/* Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary sm:px-4 sm:py-1.5 sm:text-sm">
            আমাদের বৈশিষ্ট্য
          </span>

          <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight sm:mt-4 sm:text-3xl lg:text-4xl">
            শিক্ষার্থীদের জন্য{" "}
            <span className="text-primary">আমাদের বিশেষ উদ্যোগ</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            জ্ঞান, নৈতিকতা ও আদর্শের সমন্বয়ে শিক্ষার্থীদের সুন্দর ভবিষ্যৎ
            গঠনে আমরা প্রতিশ্রুতিবদ্ধ।
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-2xl border bg-background p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-5 text-base font-semibold sm:text-lg">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}