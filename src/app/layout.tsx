import type { Metadata } from "next";
import localFont from "next/font/local";

import "./globals.css";
import { BotanicalWatermark } from "@/components/layout/BotanicalWatermark";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/navbar";
import { getSchoolBranding } from "@/lib/school-branding";
import { LanguageProvider } from "@/providers/language-provider";

export const dynamic = "force-dynamic";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-inter",
  display: "swap",
});

const hindSiliguri = localFont({
  src: [
    {
      path: "./fonts/hind-siliguri-bengali-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/hind-siliguri-bengali-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/hind-siliguri-bengali-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/hind-siliguri-bengali-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-hind-siliguri",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const branding = await getSchoolBranding();
  return {
    title: {
      default: branding.name,
      template: `%s | ${branding.name}`,
    },
    description:
      "দ্বীনি ও আধুনিক শিক্ষার সমন্বয়ে আদর্শ প্রজন্ম গড়ার প্রত্যয়ে পরিচালিত একটি শিক্ষা প্রতিষ্ঠান।",
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const branding = await getSchoolBranding();

  return (
    <html
      lang="bn"
      suppressHydrationWarning
      className={`${hindSiliguri.variable} ${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body>
        <BotanicalWatermark />
        <div className="relative z-10">
          <LanguageProvider>
            <Navbar branding={branding} />
            {children}
            <Footer branding={branding} />
          </LanguageProvider>
        </div>
      </body>
    </html>
  );
}
