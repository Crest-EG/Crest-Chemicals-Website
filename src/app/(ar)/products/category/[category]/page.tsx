import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ar } from "@content/strings/ar";
import { CatalogPage } from "@/components/products/catalog-page";
import { pageMetadata } from "@/lib/seo";
import { productStrings } from "@content/strings/products";
import type { Category } from "@content/schema";

const categories: Category[] = [
  "pesticides",
  "growth-regulators",
  "fertilizers",
  "salinity-treatments",
];

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  if (!categories.includes(category as Category)) notFound();
  const typedCategory = category as Category;
  const copy = productStrings.ar.catalog;
  return pageMetadata({
    locale: "ar",
    path: `/products/category/${typedCategory}/`,
    title: `${copy.categories[typedCategory]} | كرست للكيماويات`,
    description: copy.categoryDescriptions[typedCategory],
  });
}

export default async function ArabicCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!categories.includes(category as Category)) notFound();
  return (
    <CatalogPage
      locale="ar"
      landingStrings={ar}
      category={category as Category}
    />
  );
}
