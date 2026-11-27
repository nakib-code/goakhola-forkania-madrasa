import { Building2 } from "lucide-react";

export function MadrasaIntro() {
  return (
    <section className="bg-muted/40 py-16 md:py-20">
      <div className="container-common">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          {/* Image */}
          <div className="overflow-hidden rounded-3xl">
            <img
              src="/images/madrasa-campus.webp"
              alt="মাদ্রাসা ক্যাম্পাস"
              className="h-full min-h-[320px] w-full object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <div className="mb-4 flex items-center gap-2 text-primary">
              <Building2 className="h-5 w-5" />
              <span className="font-semibold">আমাদের মাদ্রাসা</span>
            </div>

            <h2 className="text-3xl font-bold leading-tight md:text-4xl">
              শিক্ষার মাধ্যমে
              <span className="text-primary"> আলোকিত ভবিষ্যৎ</span>
            </h2>

            <p className="mt-5 leading-7 text-muted-foreground">
              আমাদের মাদ্রাসা একটি আদর্শ শিক্ষাপ্রতিষ্ঠান হিসেবে
              শিক্ষার্থীদের দ্বীনি ও সাধারণ শিক্ষায় সমৃদ্ধ করার
              পাশাপাশি তাদের নৈতিকতা, শৃঙ্খলা ও মানবিক মূল্যবোধ
              গড়ে তুলতে কাজ করে যাচ্ছে।
            </p>

            <p className="mt-4 leading-7 text-muted-foreground">
              একটি সুন্দর ও শান্তিপূর্ণ শিক্ষার পরিবেশের মাধ্যমে
              প্রতিটি শিক্ষার্থীর মেধা ও সম্ভাবনাকে বিকশিত করার
              জন্য আমরা আন্তরিকভাবে কাজ করি।
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}