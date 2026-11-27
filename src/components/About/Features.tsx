import {
  BookOpen,
  GraduationCap,
  HeartHandshake,
  Laptop,
  ShieldCheck,
  Users,
} from "lucide-react";

const features = [
  {
    icon: GraduationCap,
    title: "অভিজ্ঞ শিক্ষক",
    description: "দক্ষ ও যত্নশীল শিক্ষকদের মাধ্যমে পাঠদান।",
  },
  {
    icon: ShieldCheck,
    title: "নিরাপদ পরিবেশ",
    description: "শিক্ষার্থীদের জন্য শান্তিপূর্ণ ও নিরাপদ পরিবেশ।",
  },
  {
    icon: BookOpen,
    title: "সমৃদ্ধ শিক্ষার পরিবেশ",
    description: "দ্বীনি ও সাধারণ শিক্ষার সুন্দর সমন্বয়।",
  },
  {
    icon: Laptop,
    title: "প্রযুক্তির ব্যবহার",
    description: "আধুনিক শিক্ষা উপকরণ ও প্রযুক্তির ব্যবহার।",
  },
  {
    icon: Users,
    title: "ব্যক্তিগত যত্ন",
    description: "প্রতিটি শিক্ষার্থীর প্রতি প্রয়োজনীয় মনোযোগ।",
  },
  {
    icon: HeartHandshake,
    title: "অভিভাবক যোগাযোগ",
    description: "শিক্ষার্থী ও অভিভাবকের সাথে নিয়মিত যোগাযোগ।",
  },
];

export function Features() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-common">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-primary">
            আমাদের বিশেষত্ব
          </p>

          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            কেন আমাদের মাদ্রাসা?
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="flex gap-4 rounded-2xl border p-6"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>

                <div>
                  <h3 className="font-bold">{feature.title}</h3>

                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}