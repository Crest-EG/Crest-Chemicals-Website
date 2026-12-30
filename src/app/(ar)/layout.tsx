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
    <html lang="ar" dir="rtl" data-scroll-behavior="smooth" className={arabic.variable}>
      <body id="top">
        <RouteScrollReset />
        <GlobalStructuredData locale="ar" />
        <LiquidNavigationProvider>{children}</LiquidNavigationProvider>
      </body>
    </html>
  );
}
