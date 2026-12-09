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
  preload: false,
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
  title: "Crest Chemicals | Agricultural Inputs",
  description:
    "Imported agricultural inputs sourced from agencies around the world, with field technical support and a local price.",
  metadataBase: new URL("https://crest-chemicals.com"),
  alternates: {
    canonical: "/en/",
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

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className={`${arabic.variable} ${latin.variable}`}>
      <body>
        <GlobalStructuredData locale="en" />
        {children}
      </body>
    </html>
  );
}
