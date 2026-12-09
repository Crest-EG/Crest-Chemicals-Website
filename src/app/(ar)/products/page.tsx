import type { Metadata } from "next";
import { ar } from "@content/strings/ar";
import { CatalogPage } from "@/components/products/catalog-page";
import { pageMetadata } from "@/lib/seo";
import { productStrings } from "@content/strings/products";

export const metadata: Metadata = pageMetadata({
  locale: "ar",
  path: "/products/",
  title: "المنتجات الزراعية | كرست للكيماويات",
  description: productStrings.ar.catalog.description,
});

export default function ArabicProductsPage() {
  return <CatalogPage locale="ar" landingStrings={ar} />;
}
