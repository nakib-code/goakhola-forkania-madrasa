import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Target } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="section-common overflow-hidden py-8 md:py-16">
      <div>
        {/* Section Header */}
        <div className="mb-10 max-w-2xl sm:mb-14">
          <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary sm:px-4 sm:py-1.5 sm:text-sm">
            আমাদের সম্পর্কে
          </span>

          <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight sm:mt-4 sm:text-3xl lg:text-4xl">
            দ্বীনি ও আধুনিক শিক্ষার সমন্বয়ে{" "}
            <span className="text-primary">আগামীর প্রজন্ম</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            গোয়াখোলা ফোরকানিয়া মাদ্রাসা একটি আদর্শ দ্বীনি শিক্ষা প্রতিষ্ঠান।
            শিক্ষার্থীদের জ্ঞান, নৈতিকতা ও আদর্শের সমন্বয়ে গড়ে তোলাই আমাদের
            প্রধান লক্ষ্য।
          </p>
        </div>

        {/* Main Content */}
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border bg-muted shadow-sm sm:rounded-3xl">
              <Image
                src="/images/madrasa-campus.jpeg"
                alt="গোয়াখোলা ফোরকানিয়া মাদ্রাসা"
                fill
                className="object-cover"
              />
            </div>

            {/* Established Badge */}
            <div className="absolute -bottom-5 left-4 rounded-xl border bg-background p-4 shadow-lg sm:left-6 sm:p-5">
              <p className="text-xs text-muted-foreground">
                প্রতিষ্ঠিত
              </p>
              <p className="mt-1 text-xl font-bold text-primary sm:text-2xl">
                ১৯XX
              </p>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              মহান আল্লাহর সন্তুষ্টি অর্জন এবং শিক্ষার্থীদের দ্বীনি জ্ঞান,
              নৈতিকতা ও প্রয়োজনীয় আধুনিক জ্ঞানে সমৃদ্ধ করে গড়ে তোলার উদ্দেশ্যে
              আমাদের প্রতিষ্ঠান কাজ করে যাচ্ছে। আমরা বিশ্বাস করি, একজন
              শিক্ষার্থীর সুন্দর ভবিষ্যতের জন্য জ্ঞান অর্জনের পাশাপাশি উত্তম
              চরিত্র ও নৈতিক মূল্যবোধ অত্যন্ত গুরুত্বপূর্ণ।
            </p>

            {/* Info Cards */}
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Goal */}
              <div className="rounded-2xl border bg-card p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Target className="h-5 w-5" />
                </div>

                <h3 className="font-semibold">আমাদের লক্ষ্য</h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  জ্ঞানী, আদর্শবান ও নৈতিকতাসম্পন্ন মানুষ হিসেবে শিক্ষার্থীদের
                  গড়ে তোলা।
                </p>
              </div>

              {/* Education */}
              <div className="rounded-2xl border bg-card p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <BookOpen className="h-5 w-5" />
                </div>

                <h3 className="font-semibold">শিক্ষার উদ্দেশ্য</h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  দ্বীনি ও নৈতিক শিক্ষার পাশাপাশি প্রয়োজনীয় জ্ঞান অর্জনের
                  সুযোগ তৈরি করা।
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-7">
              <Link
                href="/admission"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                বিস্তারিত জানুন
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}