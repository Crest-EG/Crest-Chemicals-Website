import type { Metadata } from "next";
import { siteConfig } from "../../site.config";
import { localePath, type Locale } from "./routes";

type MetadataInput = {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
  kind?: "website" | "article";
};

function absolute(path: string) {
  return new URL(path, siteConfig.url).toString();
}

export function pageMetadata({
  locale,
  path,
  title,
  description,
  image = "/og-default.png",
  kind = "website",
}: MetadataInput): Metadata {
  const arPath = localePath("ar", path);
  const enPath = localePath("en", path);
  const canonical = localePath(locale, path);
  const imageUrl = absolute(image);

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ar: arPath,
        en: enPath,
        "x-default": arPath,
      },
    },
    openGraph: {
      title,
      description,
      url: absolute(canonical),
      siteName: siteConfig.name[locale],
      locale: locale === "ar" ? "ar_EG" : "en_US",
      type: kind,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: siteConfig.name[locale] }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
