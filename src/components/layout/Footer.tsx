import Link from "next/link";

import { Mail, MapPin, Phone } from "lucide-react";

import { contactInfo } from "@/data/home";

const quickLinks = [
  { label: "হোম", href: "/" },
  { label: "আমাদের সম্পর্কে", href: "/about" },
  { label: "ইতিহাস", href: "/history" },
  { label: "নোটিশ", href: "/notices" },
  { label: "শিক্ষক মণ্ডলী", href: "/teachers" },
  { label: "গ্যালারি", href: "/gallery" },
  { label: "যোগাযোগ", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Main Footer */}
        <div className="grid gap-10 py-12 sm:py-16 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <h2 className="text-xl font-bold sm:text-2xl">
                দারুল {" "}
                <span className="text-primary">উলূম মাদরাসা</span>
              </h2>
            </Link>

            <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
              দ্বীনি শিক্ষা, নৈতিকতা ও আদর্শের সমন্বয়ে শিক্ষার্থীদের সুন্দর
              ভবিষ্যৎ গড়ে তোলার লক্ষ্যে আমরা কাজ করে যাচ্ছি।
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold">দ্রুত লিংক</h3>

            <nav className="mt-4 flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="w-fit text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold">যোগাযোগ</h3>

            <div className="mt-4 space-y-4">
              {contactInfo.slice(0, 3).map((item) => {
                const Icon =
                  item.title === "ঠিকানা"
                    ? MapPin
                    : item.title === "ফোন"
                      ? Phone
                      : Mail;

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="flex items-start gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Icon className="mt-0.5 h-4 w-4 shrink-0" />

                    <span className="break-all">{item.value}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col gap-3 border-t py-5 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="text-xs text-muted-foreground sm:text-sm">
            © {new Date().getFullYear()} গোয়াখোলা ফোরকানিয়া মাদ্রাসা।
            সর্বস্বত্ব সংরক্ষিত।
          </p>

          <p className="text-xs text-muted-foreground">
            আল্লাহ আমাদের সকলকে কবুল করুন।
          </p>
        </div>
      </div>
    </footer>
  );
}

