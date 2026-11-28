import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Bengali } from "next/font/google";

import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/navbar";
import { getSchoolBranding } from "@/lib/school-branding";
import { LanguageProvider } from "@/providers/language-provider";

export const dynamic = "force-dynamic";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSansBengali = Noto_Sans_Bengali({
  variable: "--font-noto-bengali",
  subsets: ["bengali"],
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
      className={`${geistSans.variable} ${geistMono.variable} ${notoSansBengali.variable} h-full antialiased`}
    >
      <body>
        <LanguageProvider>
          <Navbar branding={branding} />
          {children}
          <Footer branding={branding} />
        </LanguageProvider>
      </body>
    </html>
  );
}
