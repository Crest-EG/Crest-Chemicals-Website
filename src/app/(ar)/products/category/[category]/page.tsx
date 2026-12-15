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
  return pageMetadata({ locale: "ar", path: `/products/category/${category}/`, title: productStrings.ar.catalog.categories[category as Category], description: productStrings.ar.catalog.categoryDescriptions[category as Category] });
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
