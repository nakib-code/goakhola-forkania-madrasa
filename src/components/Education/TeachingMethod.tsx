import {
  ClipboardCheck,
  Lightbulb,
  MessageCircle,
  Users,
} from "lucide-react";

const methods = [
  {
    icon: Users,
    title: "অভিজ্ঞ শিক্ষকের পাঠদান",
    description:
      "দক্ষ ও যত্নশীল শিক্ষকদের মাধ্যমে নিয়মিত পাঠদান।",
  },
  {
    icon: Lightbulb,
    title: "বোঝার মাধ্যমে শিক্ষা",
    description:
      "শিক্ষার্থীদের বুঝতে ও চিন্তা করতে উৎসাহিত করা।",
  },
  {
    icon: MessageCircle,
    title: "আলোচনা ও অংশগ্রহণ",
    description:
      "শ্রেণিকক্ষে প্রশ্ন, আলোচনা ও সক্রিয় অংশগ্রহণের সুযোগ।",
  },
  {
    icon: ClipboardCheck,
    title: "নিয়মিত মূল্যায়ন",
    description:
      "শিক্ষার্থীদের অগ্রগতি পর্যবেক্ষণের জন্য নিয়মিত পরীক্ষা ও মূল্যায়ন।",
  },
];

export function TeachingMethod() {
  return (
    <section className="bg-muted/40 py-16 md:py-20">
      <div className="container-common">
        <div className="text-center">
          <p className="text-sm font-semibold text-primary">
            শিক্ষাদান পদ্ধতি
          </p>

          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            কীভাবে আমরা পড়াই
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {methods.map((method) => {
            const Icon = method.icon;

            return (
              <div
                key={method.title}
                className="rounded-2xl bg-background p-6"
              >
                <Icon className="h-7 w-7 text-primary" />

                <h3 className="mt-5 font-bold">{method.title}</h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {method.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}