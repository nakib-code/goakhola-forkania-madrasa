import { ArrowDown, History } from "lucide-react";

export function HistoryHero() {
  return (
    <section className="container-common py-12 md:py-20">
      <div className="mx-auto max-w-4xl text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
          <History className="h-7 w-7 text-primary" />
        </div>

        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
          <span className="h-2 w-2 rounded-full bg-primary" />
          আমাদের পথচলা
        </div>

        <h1 className="text-4xl font-bold leading-[1.3] tracking-tight sm:text-5xl md:text-6xl">
          আমাদের
          <span className="text-primary"> ইতিহাস</span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
          প্রতিষ্ঠার শুরু থেকে আজ পর্যন্ত আমাদের মাদ্রাসার
          শিক্ষা, আদর্শ ও অগ্রযাত্রার গল্প।
        </p>

        <a
          href="#timeline"
          className="mt-8 inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-medium transition hover:border-primary hover:text-primary"
        >
          পথচলা দেখুন
          <ArrowDown className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}