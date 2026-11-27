import { ArrowRight, GraduationCap } from "lucide-react";
import { Button } from "../ui/button";

export function EducationHero() {
  return (
    <section className="container-common overflow-hidden py-10 md:py-20">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        {/* Content */}
        <div className="text-center md:text-left">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <span className="h-2 w-2 rounded-full bg-primary" />
            দ্বীনি ও আধুনিক শিক্ষার সমন্বয়
          </div>

          <h1 className="text-4xl font-bold leading-[1.3] tracking-tight sm:text-5xl md:text-6xl">
            আমাদের
            <span className="block text-primary">শিক্ষাব্যবস্থা</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground md:mx-0 md:text-lg">
            দ্বীনি মূল্যবোধ, মানসম্মত সাধারণ শিক্ষা ও আধুনিক জ্ঞানের
            সমন্বয়ে শিক্ষার্থীদের জ্ঞান, নৈতিকতা ও দক্ষতা বিকাশে
            আমরা কাজ করে যাচ্ছি।
          </p>

          <div className="mt-7 flex justify-center md:justify-start">
            <Button size="lg" className="h-12 rounded-xl px-6">
              শিক্ষার স্তরসমূহ দেখুন
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3 md:justify-start">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <GraduationCap className="h-5 w-5 text-primary" />
            </div>

            <div className="text-left">
              <p className="text-sm font-semibold">
                জ্ঞান • নৈতিকতা • দক্ষতা
              </p>
              <p className="text-xs text-muted-foreground">
                ভবিষ্যৎ গড়ার প্রত্যয়ে
              </p>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="mx-auto w-full max-w-md">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-primary/10 shadow-xl">
            <img
              src="/images/education.webp"
              alt="শিক্ষার্থীদের পাঠদান"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}