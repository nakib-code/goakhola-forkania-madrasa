import Link from "next/link";
import {
  ArrowRight,
  Clock3,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "ঠিকানা",
    value: "গোয়াখোলা, শিবচর, মাদারীপুর, বাংলাদেশ",
    href: "#",
  },
  {
    icon: Phone,
    title: "ফোন",
    value: "01XXXXXXXXX",
    href: "tel:01XXXXXXXXX",
  },
  {
    icon: Mail,
    title: "ইমেইল",
    value: "info@example.com",
    href: "mailto:info@example.com",
  },
  {
    icon: Clock3,
    title: "কার্যক্রমের সময়",
    value: "শনিবার — বৃহস্পতিবার | সকাল ৮টা — বিকাল ৪টা",
    href: "#",
  },
];

export function ContactSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary sm:px-4 sm:py-1.5 sm:text-sm">
            যোগাযোগ
          </span>

          <h2 className="mt-3 text-2xl font-bold tracking-tight sm:mt-4 sm:text-3xl lg:text-4xl">
            আমাদের সাথে{" "}
            <span className="text-primary">যোগাযোগ করুন</span>
          </h2>

          <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            ভর্তি, শিক্ষা কার্যক্রম অথবা যেকোনো তথ্যের জন্য আমাদের সাথে
            যোগাযোগ করতে পারেন।
          </p>
        </div>

        {/* Content */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Contact Information */}
          <div className="space-y-3 sm:space-y-4">
            {contactInfo.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex items-start gap-4 rounded-2xl border bg-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted-foreground">
                      {item.title}
                    </p>

                    <p className="mt-1 break-words text-sm font-medium leading-6 sm:text-base">
                      {item.value}
                    </p>
                  </div>
                </Link>
              );
            })}

            {/* Contact CTA */}
            <div className="pt-3">
              <Link
                href="/contact"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:w-auto"
              >
                বিস্তারিত যোগাযোগ
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Map */}
          <div className="overflow-hidden rounded-2xl border bg-muted shadow-sm">
            <div className="flex aspect-[4/3] items-center justify-center sm:aspect-video lg:h-full lg:min-h-[430px]">
              <div className="px-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <MapPin className="h-7 w-7" />
                </div>

                <h3 className="mt-4 text-lg font-semibold">
                  আমাদের অবস্থান
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  গোয়াখোলা ফোরকানিয়া মাদ্রাসার সঠিক অবস্থান দেখতে
                  Google Maps ব্যবহার করুন।
                </p>

                <Link
                  href="#"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                  Google Maps-এ দেখুন
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}