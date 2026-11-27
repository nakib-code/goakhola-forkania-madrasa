import {
  BookOpen,
  GraduationCap,
  School,
  Star,
  Trophy,
} from "lucide-react";

const levels = [
  {
    icon: BookOpen,
    level: "ইবতেদায়ী",
    description: "প্রাথমিক স্তরের শিক্ষা",
  },
  {
    icon: School,
    level: "দাখিল",
    description: "মাধ্যমিক স্তরের শিক্ষা",
  },
  {
    icon: GraduationCap,
    level: "আলিম",
    description: "উচ্চ মাধ্যমিক স্তরের শিক্ষা",
  },
  {
    icon: Star,
    level: "ফাজিল",
    description: "স্নাতক পর্যায়ের শিক্ষা",
  },
  {
    icon: Trophy,
    level: "কামিল",
    description: "স্নাতকোত্তর পর্যায়ের শিক্ষা",
  },
];

export function EducationLevels() {
  return (
    <section className="bg-muted/40 py-16 md:py-20">
      <div className="container-common">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-primary">
            শিক্ষার স্তরসমূহ
          </p>

          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            ইবতেদায়ী থেকে কামিল
          </h2>

          <p className="mt-4 leading-7 text-muted-foreground">
            শিক্ষার্থীদের জন্য ধারাবাহিক শিক্ষার সুযোগ।
          </p>
        </div>

        <div className="mt-12">
          {/* Desktop */}
          <div className="hidden items-start justify-between gap-4 md:flex">
            {levels.map((item, index) => {
              const Icon = item.icon;

              return (
                <div key={item.level} className="relative flex-1 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Icon className="h-7 w-7" />
                  </div>

                  <h3 className="mt-4 font-bold">{item.level}</h3>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.description}
                  </p>

                  {index !== levels.length - 1 && (
                    <div className="absolute left-[60%] top-8 h-px w-[80%] bg-border" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Mobile */}
          <div className="space-y-4 md:hidden">
            {levels.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.level}
                  className="flex items-center gap-4 rounded-2xl bg-background p-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div>
                    <h3 className="font-bold">{item.level}</h3>

                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  <span className="ml-auto text-sm font-bold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}