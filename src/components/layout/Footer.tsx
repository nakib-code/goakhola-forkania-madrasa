import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { SchoolLogo } from "@/components/layout/SchoolLogo";
import type { SchoolBranding } from "@/lib/school-branding";

const quickLinks = [
  { label: "হোম", href: "/" },
  { label: "নোটিশ", href: "/notice" },
  { label: "ভর্তি তথ্য", href: "/admission" },
  { label: "ভর্তি আবেদন", href: "/admission/apply" },
  { label: "আবেদন ট্র্যাক করুন", href: "/admission/track" },
];

export function Footer({ branding }: { branding: SchoolBranding }) {
  const hasContact = Boolean(
    branding.address || branding.phone || branding.email,
  );

  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Main Footer */}
        <div className="grid gap-10 py-12 sm:py-16 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3">
              <SchoolLogo
                logo={branding.logo}
                name={branding.name}
                sizeClass="size-10"
              />
              <h2 className="text-xl font-bold sm:text-2xl">{branding.name}</h2>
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

            <div className="mt-4 space-y-3.5 text-sm text-muted-foreground">
              {branding.address && (
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="break-words">{branding.address}</span>
                </div>
              )}

              {branding.phone && (
                <a
                  href={`tel:${branding.phone}`}
                  className="flex items-start gap-3 transition-colors hover:text-primary"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="break-all">{branding.phone}</span>
                </a>
              )}

              {branding.email && (
                <a
                  href={`mailto:${branding.email}`}
                  className="flex items-start gap-3 transition-colors hover:text-primary"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="break-all">{branding.email}</span>
                </a>
              )}

              {!hasContact && (
                <p className="text-xs text-muted-foreground">
                  প্রতিষ্ঠানের যোগাযোগের তথ্য স্কুল সেটিংস থেকে হালনাগাদ করা
                  হবে।
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col gap-3 border-t py-5 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="text-xs text-muted-foreground sm:text-sm">
            © {new Date().getFullYear()} {branding.name}। সর্বস্বত্ব সংরক্ষিত।
          </p>

          <p className="text-xs text-muted-foreground">
            আল্লাহ আমাদের সকলকে কবুল করুন।
          </p>
        </div>
      </div>
    </footer>
  );
}
