import type { Metadata } from "next";
import { en } from "@content/strings/en";
import { CatalogPage } from "@/components/products/catalog-page";
import { pageMetadata } from "@/lib/seo";
import { productStrings } from "@content/strings/products";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  path: "/products/",
  title: "Agricultural Products | Crest Chemicals",
  description: productStrings.en.catalog.description,
});

export default function EnglishProductsPage() {
  return <CatalogPage locale="en" landingStrings={en} />;
}
