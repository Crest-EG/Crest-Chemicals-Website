import type { Metadata } from "next";
import localFont from "next/font/local";
import "../globals.css";
import { siteConfig } from "../../../site.config";
import { GlobalStructuredData } from "@/components/structured-data";

const arabic = localFont({
  src: [
    { path: "../../../public/fonts/ibm-plex-sans-arabic-400.woff2", weight: "400", style: "normal" },
    { path: "../../../public/fonts/ibm-plex-sans-arabic-500.woff2", weight: "500", style: "normal" },
    { path: "../../../public/fonts/ibm-plex-sans-arabic-600.woff2", weight: "600", style: "normal" },
    { path: "../../../public/fonts/ibm-plex-sans-arabic-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-arabic",
  display: "swap",
  fallback: ["Tahoma", "Arial", "sans-serif"],
});

const latin = localFont({
  src: "../../../public/fonts/inter-variable.woff2",
  variable: "--font-latin",
  weight: "100 900",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

export const metadata: Metadata = {
  title: "كرست للكيماويات | مستلزمات الإنتاج الزراعي",
  description:
    "مستلزمات إنتاج زراعي مستوردة من وكالات حول العالم، مع دعم فني ميداني وسعر محلي.",
  metadataBase: new URL("https://crest-chemicals.com"),
  alternates: {
    canonical: "/",
    languages: { ar: "/", en: "/en/", "x-default": "/" },
  },
  icons: {
    icon: ["/brand/favicon.ico", "/brand/crest-mark.svg"],
    apple: "/brand/apple-touch-icon.png",
  },
  ...(siteConfig.searchConsoleVerification
    ? { verification: { google: siteConfig.searchConsoleVerification } }
    : {}),
};

export default function ArabicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={`${arabic.variable} ${latin.variable}`}>
      <body>
        <GlobalStructuredData locale="ar" />
        {children}
      </body>
    </html>
  );
}
