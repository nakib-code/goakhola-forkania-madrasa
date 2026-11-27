import { ArrowRight, BookOpen, Users } from "lucide-react";
import { Button } from "../ui/button";

export function HistoryPresent() {
  return (
    <section className="bg-muted/40 py-16 md:py-20">
      <div className="container-common">
        <div className="rounded-3xl bg-background p-8 shadow-sm md:p-12">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
              <BookOpen className="h-7 w-7 text-primary" />
            </div>

            <p className="mt-5 text-sm font-semibold text-primary">
              আজকের আমরা
            </p>

            <h2 className="mt-2 text-3xl font-bold md:text-4xl">
              ঐতিহ্য ধরে রেখে ভবিষ্যতের পথে
            </h2>

            <p className="mt-5 leading-7 text-muted-foreground">
              দীর্ঘ পথচলার অভিজ্ঞতা ও ঐতিহ্যকে ধারণ করে আমরা
              আধুনিক শিক্ষার সুযোগ তৈরি করছি। আমাদের লক্ষ্য হলো
              জ্ঞানী, নৈতিক ও দক্ষ মানুষ হিসেবে শিক্ষার্থীদের
              গড়ে তোলা।
            </p>

            {/* Stats */}
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border p-5">
                <Users className="mx-auto h-6 w-6 text-primary" />

                <p className="mt-3 text-2xl font-bold">
                  ৪০+
                </p>

                <p className="text-sm text-muted-foreground">
                  বছরের পথচলা
                </p>
              </div>

              <div className="rounded-2xl border p-5">
                <BookOpen className="mx-auto h-6 w-6 text-primary" />

                <p className="mt-3 text-2xl font-bold">
                  ৫
                </p>

                <p className="text-sm text-muted-foreground">
                  শিক্ষা স্তর
                </p>
              </div>

              <div className="rounded-2xl border p-5">
                <Users className="mx-auto h-6 w-6 text-primary" />

                <p className="mt-3 text-2xl font-bold">
                  ১০০০+
                </p>

                <p className="text-sm text-muted-foreground">
                  শিক্ষার্থী
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                size="lg"
                className="h-12 rounded-xl px-6"
              >
                শিক্ষাব্যবস্থা দেখুন
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="h-12 rounded-xl px-6"
              >
                আমাদের সম্পর্কে
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}