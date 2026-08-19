import Link from "next/link";
import {
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const quickLinks = [
  { label: "হোম", href: "/" },
  { label: "আমাদের সম্পর্কে", href: "/about" },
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
                গোয়াখোলা{" "}
                <span className="text-primary">ফোরকানিয়া মাদ্রাসা</span>
              </h2>
            </Link>

            <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
              দ্বীনি শিক্ষা, নৈতিকতা ও আদর্শের সমন্বয়ে শিক্ষার্থীদের
              সুন্দর ভবিষ্যৎ গড়ে তোলার লক্ষ্যে আমরা কাজ করে যাচ্ছি।
            </p>

            {/* Social */}
            <div className="mt-5 flex items-center gap-2">
              {/* <Link
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-xl border bg-background text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Facebook className="h-4 w-4" />
              </Link> */}

              {/* <Link
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border bg-background text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Instagram className="h-4 w-4" />
              </Link> */}
            </div>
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
              <Link
                href="#"
                className="flex items-start gap-3 text-sm text-muted-foreground hover:text-primary"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  গোয়াখোলা, বাংলাদেশ
                </span>
              </Link>

              <Link
                href="tel:01XXXXXXXXX"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span>01XXXXXXXXX</span>
              </Link>

              <Link
                href="mailto:info@example.com"
                className="flex items-center gap-3 break-all text-sm text-muted-foreground hover:text-primary"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span>info@example.com</span>
              </Link>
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