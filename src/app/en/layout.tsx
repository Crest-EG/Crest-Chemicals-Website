import type { Metadata } from "next";
import localFont from "next/font/local";
import "../site.css";
import { siteConfig } from "../../../site.config";
import { GlobalStructuredData } from "@/components/structured-data";
import { RouteScrollReset } from "@/components/route-scroll-reset";
import { LiquidNavigationProvider } from "@/components/products/liquid-navigation";

const arabic = localFont({
  src: "../../../public/fonts/Montserrat-Arabic-Regular.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-arabic",
  display: "swap",
  preload: false,
});

const hero = localFont({
  src: "../../../public/fonts/bodoni-moda-latin-variable.woff2",
  weight: "400 700",
  variable: "--font-hero",
  display: "swap",
  preload: false,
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
    <html lang="en" dir="ltr" data-scroll-behavior="smooth" className={`${arabic.variable} ${hero.variable}`}>
      <body id="top">
        <RouteScrollReset />
        <GlobalStructuredData locale="en" />
        <LiquidNavigationProvider>{children}</LiquidNavigationProvider>
      </body>
    </html>
  );
}
