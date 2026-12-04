import { ArrowRight, BookOpen } from "lucide-react";
import { Button } from "../ui/button";

export function AboutHero() {
  return (
    <section className="container-common overflow-hidden py-10 md:py-20">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        {/* Content */}
        <div className="text-center md:text-left">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <span className="h-2 w-2 rounded-full bg-primary" />
            জ্ঞান • নৈতিকতা • আদর্শ
          </div>

          <h1 className="text-4xl font-bold leading-[1.3] tracking-tight sm:text-5xl md:text-6xl">
            আমাদের
            <span className="block text-primary">সম্পর্কে</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground md:mx-0 md:text-lg">
            দ্বীনি ও সাধারণ শিক্ষার সমন্বয়ে শিক্ষার্থীদের জ্ঞান,
            নৈতিকতা ও আদর্শের মাধ্যমে একজন সুন্দর মানুষ হিসেবে গড়ে
            তোলাই আমাদের লক্ষ্য।
          </p>

          <div className="mt-7 flex justify-center md:justify-start">
            <Button size="lg" className="h-12 rounded-xl px-6">
              আমাদের কার্যক্রম
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3 md:justify-start">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>

            <div className="text-left">
              <p className="text-sm font-semibold">
                শিক্ষাই আমাদের অঙ্গীকার
              </p>
              <p className="text-xs text-muted-foreground">
                সুন্দর ভবিষ্যতের প্রত্যয়ে
              </p>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="mx-auto w-full max-w-md">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-primary/10 shadow-xl">
            <img
              src="/images/gallery/campus.jpeg"
              alt="মাদ্রাসার ভবন"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}