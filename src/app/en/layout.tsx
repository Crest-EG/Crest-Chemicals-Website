import type { Metadata } from "next";
import localFont from "next/font/local";
import "../globals.css";
import { siteConfig } from "../../../site.config";
import { GlobalStructuredData } from "@/components/structured-data";
import { RouteScrollReset } from "@/components/route-scroll-reset";

const arabic = localFont({
  src: "../../../public/fonts/Montserrat-Arabic-Regular.woff2",
  weight: "400",
  style: "normal",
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
    <html lang="en" dir="ltr" data-scroll-behavior="smooth" className={`${arabic.variable} ${latin.variable}`}>
      <body id="top">
        <RouteScrollReset />
        <GlobalStructuredData locale="en" />
        {children}
      </body>
    </html>
  );
}
