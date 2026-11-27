import { CheckCircle2 } from "lucide-react";

const commitments = [
  "মানসম্মত শিক্ষা নিশ্চিত করা",
  "শিক্ষার্থীদের নৈতিক বিকাশে গুরুত্ব দেওয়া",
  "শান্তিপূর্ণ ও সুন্দর শিক্ষার পরিবেশ তৈরি করা",
  "প্রতিটি শিক্ষার্থীর সম্ভাবনা বিকাশে সহযোগিতা করা",
];

export function Commitment() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-common">
        <div className="rounded-3xl bg-primary/10 p-8 md:p-12">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-primary">
              আমাদের অঙ্গীকার
            </p>

            <h2 className="mt-2 text-3xl font-bold md:text-4xl">
              একটি আদর্শ প্রজন্ম গড়ে তোলাই আমাদের অঙ্গীকার
            </h2>

            <p className="mt-5 leading-7 text-muted-foreground">
              শিক্ষার্থীদের জ্ঞান, চরিত্র ও দক্ষতার বিকাশে আমরা
              আন্তরিকভাবে কাজ করে যাচ্ছি।
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {commitments.map((commitment) => (
                <div
                  key={commitment}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />

                  <span className="text-sm font-medium">
                    {commitment}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}