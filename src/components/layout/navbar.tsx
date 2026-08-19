"use client";

import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

const navItems = [
  { label: "হোম", href: "/" },
  { label: "আমাদের সম্পর্কে", href: "/about" },
  { label: "শিক্ষাব্যবস্থা", href: "/education" },
  { label: "নোটিশ", href: "/notice" },
  { label: "যোগাযোগ", href: "/contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ========================================
          Top Information Bar
          Scroll করলে এই অংশটি চলে যাবে
      ======================================== */}
      <div className="border-b border-primary/10 bg-primary text-primary-foreground">
        <div className="container-common">
          <div className="flex h-9 items-center justify-between gap-3 sm:h-10">
            {/* Madrasa Name */}
            <p className="truncate text-xs font-medium sm:text-sm">
              গোয়াখোলা ফোরকানিয়া মাদ্রাসা
            </p>

            {/* Phone */}
            <a
              href="tel:01XXXXXXXXX"
              className="flex shrink-0 items-center gap-1.5 text-xs font-medium transition-opacity hover:opacity-80 sm:text-sm"
            >
              <Phone className="size-3.5 sm:size-4" />
              <span>01XXXXXXXXX</span>
            </a>
          </div>
        </div>
      </div>

      {/* ========================================
          Main Navbar
          শুধু এই অংশ sticky থাকবে
      ======================================== */}
      <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-background/90 backdrop-blur-xl">
        <div className="container-common">
          <div className="flex h-16 items-center justify-between">
            {/* ==================================
                Logo
            ================================== */}
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2"
            >
              {/* Logo Icon */}
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-sm">
                G
              </span>

              {/* Logo Text */}
              <div className="leading-none">
                <span className="block text-base font-bold tracking-tight">
                  Goakhola<span className="text-primary">.</span>
                </span>

                <span className="text-[10px] text-muted-foreground">
                  দ্বীনি ও আধুনিক শিক্ষা
                </span>
              </div>
            </Link>

            {/* ==================================
                Desktop Navigation
            ================================== */}
            <nav className="hidden items-center gap-1 md:flex">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* ==================================
                Desktop Admission CTA
            ================================== */}
            <div className="hidden md:block">
              <Button
                render={<Link href="/admission" />}
                className="rounded-xl"
              >
                ভর্তি তথ্য
              </Button>
            </div>

            {/* ==================================
                Mobile Menu Button
            ================================== */}
            <Button
              variant="ghost"
              size="icon"
              className="size-10 rounded-xl md:hidden"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </Button>
          </div>

          {/* ==================================
              Mobile Navigation
          ================================== */}
          {open && (
            <div className="border-t border-primary/10 py-4 md:hidden">
              <nav className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              {/* Mobile Admission CTA */}
              <div className="mt-3 border-t border-primary/10 pt-3">
                <Button
                  render={<Link href="/admission" />}
                  className="h-11 w-full rounded-xl"
                  onClick={() => setOpen(false)}
                >
                  ভর্তি তথ্য দেখুন
                </Button>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}