"use client";

import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { SchoolLogo } from "@/components/layout/SchoolLogo";
import { Button } from "@/components/ui/button";
import { navItems } from "@/data/navbar";
import type { SchoolBranding } from "@/lib/school-branding";
import { useLanguage } from "@/providers/language-provider";

export function Navbar({ branding }: { branding: SchoolBranding }) {
  const [open, setOpen] = useState(false);
  const { t, isBn } = useLanguage();
  const schoolName = isBn ? branding.name : (branding.nameEn ?? branding.name);

  return (
    <>
      {/* Top Information Bar */}
      <div className="border-b border-primary/10 bg-primary text-primary-foreground">
        <div className="container-common">
          <div className="flex h-9 items-center justify-between gap-3 sm:h-10">
            <p className="truncate text-xs font-medium sm:text-sm">
              {schoolName}
            </p>

            {branding.phone ? (
              <a
                href={`tel:${branding.phone}`}
                className="flex shrink-0 items-center gap-1.5 text-xs font-medium transition-opacity hover:opacity-80 sm:text-sm"
              >
                <Phone className="size-3.5 sm:size-4" />
                <span>{branding.phone}</span>
              </a>
            ) : (
              <Link
                href="/admission/apply"
                className="shrink-0 text-xs font-medium transition-opacity hover:opacity-80 sm:text-sm"
              >
                {t("অনলাইন ভর্তি চলছে", "Online Admission Open")}
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-background/90 backdrop-blur-xl">
        <div className="container-common">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="flex min-w-0 items-center gap-2.5"
            >
              <SchoolLogo logo={branding.logo} name={schoolName} />

              <div className="min-w-0 leading-none">
                <span className="block truncate text-base font-bold tracking-tight">
                  {schoolName}
                </span>

                <span className="mt-1 block text-[10px] text-muted-foreground">
                  {t("দ্বীনি ও আধুনিক শিক্ষা", "Islamic & Modern Education")}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-0.5 lg:flex xl:gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary xl:px-4"
                >
                  {isBn ? item.label : item.labelEn}
                </Link>
              ))}
            </nav>

            {/* Desktop Admission CTA */}
            <div className="hidden items-center gap-2 lg:flex">
              <LanguageSwitcher compact />
              <Link
                href="/admission/track"
                className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary xl:px-3.5"
              >
                {t("ট্র্যাক করুন", "Track Status")}
              </Link>
              <Link
                href="/admission/apply"
                className="button-common button-primary whitespace-nowrap"
              >
                {t("ভর্তি আবেদন", "Apply Now")}
              </Link>
            </div>

            {/* Mobile & Tablet Controls */}
            <div className="flex items-center gap-1.5 lg:hidden">
              <LanguageSwitcher compact />
              <Button
                variant="ghost"
                size="icon"
                className="size-10 rounded-xl"
                onClick={() => setOpen((prev) => !prev)}
                aria-label={
                  open
                    ? t("মেনু বন্ধ করুন", "Close menu")
                    : t("মেনু খুলুন", "Open menu")
                }
                aria-expanded={open}
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile & Tablet Navigation */}
          {open && (
            <div className="border-t border-primary/10 py-4 lg:hidden">
              <nav className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                  >
                    {isBn ? item.label : item.labelEn}
                  </Link>
                ))}
              </nav>

              {/* Mobile Admission CTA */}
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-primary/10 pt-3">
                <Link
                  href="/admission/track"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-10 items-center justify-center rounded-xl border border-primary/20 text-sm font-medium text-primary"
                >
                  {t("ট্র্যাক করুন", "Track Status")}
                </Link>
                <Link
                  href="/admission/apply"
                  onClick={() => setOpen(false)}
                  className="button-common button-primary w-full"
                >
                  {t("ভর্তি আবেদন", "Apply Now")}
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
