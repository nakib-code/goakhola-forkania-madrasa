"use client";

import { useState } from "react";

interface SchoolLogoProps {
  logo: string | null;
  name: string;
  sizeClass?: string;
}

export function SchoolLogo({
  logo,
  name,
  sizeClass = "size-9",
}: SchoolLogoProps) {
  const [failed, setFailed] = useState(false);
  const initial = (name.trim().charAt(0) || "M").toUpperCase();

  if (logo && !failed) {
    return (
      <span
        className={`relative flex ${sizeClass} shrink-0 items-center justify-center overflow-hidden rounded-xl border border-primary/15 bg-background shadow-sm`}
      >
        {/* biome-ignore lint/performance/noImgElement: External school logo with runtime error fallback */}
        <img
          src={logo}
          alt={name}
          onError={() => setFailed(true)}
          className="h-full w-full object-contain p-0.5"
        />
      </span>
    );
  }

  return (
    <span
      className={`flex ${sizeClass} shrink-0 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-sm`}
    >
      {initial}
    </span>
  );
}
