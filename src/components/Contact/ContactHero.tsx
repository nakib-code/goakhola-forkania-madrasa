import { Mail, MapPin, Phone } from "lucide-react";

export function ContactHero() {
  return (
    <section className="container-common py-10 md:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
          <Mail className="h-7 w-7 text-primary" />
        </div>

        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
          <span className="h-2 w-2 rounded-full bg-primary" />
          আমরা আপনার পাশে আছি
        </div>

        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          আমাদের সাথে
          <span className="text-primary"> যোগাযোগ করুন</span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
          ভর্তি, শিক্ষাব্যবস্থা, নোটিশ অথবা যেকোনো তথ্যের জন্য
          আমাদের সাথে যোগাযোগ করতে পারেন।
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <div className="flex items-center gap-2 rounded-full border bg-background px-4 py-2 text-sm">
            <Phone className="h-4 w-4 text-primary" />
            ফোন
          </div>

          <div className="flex items-center gap-2 rounded-full border bg-background px-4 py-2 text-sm">
            <Mail className="h-4 w-4 text-primary" />
            ইমেইল
          </div>

          <div className="flex items-center gap-2 rounded-full border bg-background px-4 py-2 text-sm">
            <MapPin className="h-4 w-4 text-primary" />
            ঠিকানা
          </div>
        </div>
      </div>
    </section>
  );
}