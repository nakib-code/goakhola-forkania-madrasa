import { Building2, CalendarDays } from "lucide-react";

export function FoundingStory() {
  return (
    <section className="bg-muted/40 py-16 md:py-20">
      <div className="container-common">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          {/* Image */}
          <div className="overflow-hidden rounded-3xl">
            <img
              src="/images/history.webp"
              alt="মাদ্রাসার পুরনো ছবি"
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Building2 className="h-6 w-6 text-primary" />
            </div>

            <p className="mt-5 text-sm font-semibold text-primary">
              প্রতিষ্ঠার গল্প
            </p>

            <h2 className="mt-2 text-3xl font-bold md:text-4xl">
              একটি স্বপ্ন থেকে পথচলা
            </h2>

            <p className="mt-5 leading-7 text-muted-foreground">
              দ্বীনি শিক্ষা ও নৈতিক মূল্যবোধের মাধ্যমে একটি আদর্শ
              প্রজন্ম গড়ে তোলার লক্ষ্য নিয়ে আমাদের মাদ্রাসার
              যাত্রা শুরু হয়।
            </p>

            <p className="mt-4 leading-7 text-muted-foreground">
              সময়ের সাথে শিক্ষার্থীদের চাহিদা ও সমাজের পরিবর্তনের
              সাথে তাল মিলিয়ে আমাদের শিক্ষা কার্যক্রম, অবকাঠামো
              এবং শিক্ষাদান পদ্ধতিতে বিভিন্ন উন্নয়ন করা হয়েছে।
            </p>

            <div className="mt-7 flex items-center gap-3 rounded-2xl border bg-background p-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                <CalendarDays className="h-5 w-5 text-primary" />
              </div>

              <div>
                <p className="text-xs text-muted-foreground">
                  প্রতিষ্ঠার বছর
                </p>

                <p className="font-bold">
                  ১৯৮৫
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}