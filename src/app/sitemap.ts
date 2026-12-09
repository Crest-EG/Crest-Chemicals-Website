import type { MetadataRoute } from "next";
import { products } from "../../content/products";
import type { Category, PesticideSubtype } from "../../content/schema";
import { siteConfig } from "../../site.config";
import { categoryPath, localePath, productPath } from "../lib/routes";

export const dynamic = "force-static";

const categories: Category[] = [
  "pesticides",
  "growth-regulators",
  "fertilizers",
  "salinity-treatments",
];
const pesticideSubtypes: PesticideSubtype[] = [
  "nematicides",
  "fungicides",
  "insecticides",
  "acaricides",
  "herbicides",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/products/",
    ...categories.map((category) => categoryPath("ar", category)),
    ...pesticideSubtypes.map((subtype) => categoryPath("ar", "pesticides", subtype)),
    ...products.map(({ id }) => productPath("ar", id)),
    "/about/",
    "/contact/",
    "/privacy/",
    "/terms/",
  ];

  return paths.map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
    alternates: {
      languages: {
        ar: new URL(localePath("ar", path), siteConfig.url).toString(),
        en: new URL(localePath("en", path), siteConfig.url).toString(),
        "x-default": new URL(localePath("ar", path), siteConfig.url).toString(),
      },
    },
  }));
}
