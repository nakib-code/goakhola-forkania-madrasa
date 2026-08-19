import Link from "next/link";
import { ArrowRight, BookOpen, Phone } from "lucide-react";

export function AdmissionCTASection() {
  return (
    <section className="px-4 py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto">
        <div className="relative isolate overflow-hidden rounded-3xl bg-primary px-5 py-12 text-primary-foreground sm:px-10 sm:py-16 lg:px-16">
          {/* Decorative circles */}
          <div className="absolute -right-20 -top-20 -z-10 h-56 w-56 rounded-full bg-white/10" />
          <div className="absolute -bottom-24 -left-16 -z-10 h-64 w-64 rounded-full bg-white/5" />

          {/* Content */}
          <div className="mx-auto max-w-3xl text-center">
            {/* Badge */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium backdrop-blur-sm sm:text-sm">
              <BookOpen className="h-4 w-4" />
              ভর্তি কার্যক্রম
            </div>

            {/* Heading */}
            <h2 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              আপনার সন্তানের সুন্দর ভবিষ্যৎ
              <br className="hidden sm:block" />
              গড়ার যাত্রা শুরু হোক আজ থেকেই
            </h2>

            {/* Description */}
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-primary-foreground/80 sm:text-base sm:leading-8">
              দ্বীনি শিক্ষা, নৈতিকতা ও আদর্শের সমন্বয়ে আপনার সন্তানকে
              গড়ে তুলতে গোয়াখোলা ফোরকানিয়া মাদ্রাসার সাথে যুক্ত হোন।
              ভর্তি সংক্রান্ত বিস্তারিত তথ্য জানতে আমাদের সাথে যোগাযোগ করুন।
            </p>

            {/* Actions */}
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:justify-center">
              <Link
                href="/admission"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-background px-5 text-sm font-semibold text-foreground shadow-sm transition-transform hover:-translate-y-0.5 sm:h-12 sm:px-6"
              >
                ভর্তি সম্পর্কে জানুন
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 text-sm font-medium backdrop-blur-sm transition-colors hover:bg-white/20 sm:h-12 sm:px-6"
              >
                <Phone className="h-4 w-4" />
                যোগাযোগ করুন
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}