import { Eye, Target } from "lucide-react";

const items = [
  {
    icon: Target,
    title: "আমাদের লক্ষ্য",
    description:
      "দ্বীনি ও সাধারণ শিক্ষার সমন্বয়ে জ্ঞানী, নৈতিক ও দায়িত্বশীল প্রজন্ম গড়ে তোলা।",
  },
  {
    icon: Eye,
    title: "আমাদের উদ্দেশ্য",
    description:
      "শিক্ষার্থীদের জ্ঞান, চরিত্র, শৃঙ্খলা ও মানবিক মূল্যবোধের বিকাশ ঘটানো।",
  },
];

export function MissionVision() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-common">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-primary">
            আমাদের লক্ষ্য ও উদ্দেশ্য
          </p>

          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            কী নিয়ে আমরা এগিয়ে চলেছি?
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border bg-background p-7 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>

                <h3 className="mt-5 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-muted-foreground">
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