"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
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
    <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-background/85 backdrop-blur-xl">
      <div className="container-common">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-sm">
              M
            </span>

            <div className="leading-none">
              <span className="block text-base font-bold tracking-tight">
                Madrasha<span className="text-primary">.</span>
              </span>

              <span className="text-[10px] text-muted-foreground">
                দ্বীনি ও আধুনিক শিক্ষা
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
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

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Button
              render={<Link href="/admission" />}
              className="rounded-xl"
            >
              ভর্তি তথ্য
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="size-10 rounded-xl md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </Button>
        </div>

        {/* Mobile Menu */}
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
  );
}