"use client";

import { Languages } from "lucide-react";
import { useLanguage } from "@/providers/language-provider";

interface LanguageSwitcherProps {
  compact?: boolean;
  className?: string;
}

export function LanguageSwitcher({
  compact = false,
  className = "",
}: LanguageSwitcherProps) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t("ভাষা পরিবর্তন", "Language switcher")}
      className={`inline-flex items-center rounded-lg border border-primary/20 bg-primary/5 p-0.5 text-xs font-semibold ${className}`}
    >
      {!compact && <Languages className="mx-1.5 size-3.5 text-primary/70" />}
      <button
        type="button"
        onClick={() => setLang("bn")}
        aria-pressed={lang === "bn"}
        className={`rounded-md px-2 py-1 transition-colors ${
          lang === "bn"
            ? "bg-primary text-primary-foreground shadow-xs"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        বাংলা
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`rounded-md px-2 py-1 transition-colors ${
          lang === "en"
            ? "bg-primary text-primary-foreground shadow-xs"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        EN
      </button>
    </div>
  );
}
