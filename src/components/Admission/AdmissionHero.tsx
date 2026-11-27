import { ArrowRight, BookOpen, ChevronDown } from "lucide-react";
import { Button } from "../ui/button";

export function AdmissionHero() {
    return (
        <section className="container-common overflow-hidden py-8 md:py-16">
            <div className="flex flex-col gap-10 md:flex-row md:items-center md:gap-12">
                
                {/* Content */}
                <div className="flex-1 text-center md:text-left">
                    
                    {/* Admission Badge */}
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                        <span className="h-2 w-2 rounded-full bg-primary" />
                        ২০২৬ শিক্ষাবর্ষে ভর্তি কার্যক্রম চলছে
                    </div>

                    {/* Heading */}
                    <h1 className="text-3xl font-bold leading-[1.3] tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl">
                        দ্বীনি ও আধুনিক শিক্ষায়
                        <span className="mt-2 block text-primary">
                            গড়ে উঠুক ভবিষ্যৎ
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground md:mx-0 md:text-lg">
                        মানসম্মত দ্বীনি ও সাধারণ শিক্ষার সমন্বয়ে আপনার সন্তানের জ্ঞান, নৈতিকতা ও ভবিষ্যৎ গড়ে তুলতে আমরা প্রতিশ্রুতিবদ্ধ। ভর্তি সংক্রান্ত সকল তথ্য এখানে জানতে পারবেন।
                    </p>

                    {/* Actions */}
                    <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
                        <Button
                            size="lg"
                            className="h-12 w-full rounded-xl px-6 sm:w-auto"
                        >
                            ভর্তি আবেদন করুন
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>

                        <Button
                            size="lg"
                            variant="outline"
                            className="h-12 w-full rounded-xl px-6 sm:w-auto"
                        >
                            ভর্তি তথ্য দেখুন
                        </Button>
                    </div>

                    {/* Small Trust Info */}
                    <div className="mt-8 flex items-center justify-center gap-3 md:justify-start">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                            <BookOpen className="h-5 w-5 text-primary" />
                        </div>

                        <div className="text-left">
                            <p className="text-sm font-semibold">
                                জ্ঞান • নৈতিকতা • আদর্শ
                            </p>
                            <p className="text-xs text-muted-foreground">
                                সুন্দর ভবিষ্যতের প্রত্যয়ে
                            </p>
                        </div>
                    </div>
                </div>

                {/* Image */}
                <div className="flex-1">
  <div className="mx-auto max-w-md rounded-3xl border bg-background p-6 shadow-xl">

    <div className="mb-6 flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10">
        🔔
      </div>

      <div>
        <p className="text-sm text-muted-foreground">
          গুরুত্বপূর্ণ নোটিশ
        </p>

        <h2 className="font-bold">
          ২০২৬ শিক্ষাবর্ষে ভর্তি চলছে
        </h2>
      </div>
    </div>

    <div className="space-y-4">
      <div className="rounded-xl bg-muted/50 p-4">
        <p className="text-xs text-muted-foreground">
          আবেদন শেষ
        </p>
        <p className="mt-1 font-semibold">
          ২৫ ডিসেম্বর ২০২৬
        </p>
      </div>

      <div className="rounded-xl bg-muted/50 p-4">
        <p className="text-xs text-muted-foreground">
          ভর্তি পরীক্ষা
        </p>
        <p className="mt-1 font-semibold">
          ২৮ ডিসেম্বর ২০২৬
        </p>
      </div>
    </div>

    <Button className="mt-6 w-full rounded-xl">
      ভর্তি নির্দেশিকা দেখুন
      <ArrowRight className="ml-2 h-4 w-4" />
    </Button>

  </div>
</div>
            </div>

            {/* Scroll Indicator */}
            <div className="mt-12 flex justify-center md:hidden">
                <ChevronDown className="h-5 w-5 animate-bounce text-muted-foreground" />
            </div>
        </section>
    );
}