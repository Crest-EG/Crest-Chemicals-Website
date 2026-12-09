import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { en } from "@content/strings/en";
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
  const copy = productStrings.en.catalog;
  return pageMetadata({
    locale: "en",
    path: `/products/category/${typedCategory}/`,
    title: `${copy.categories[typedCategory]} | Crest Chemicals`,
    description: copy.categoryDescriptions[typedCategory],
  });
}

export default async function EnglishCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!categories.includes(category as Category)) notFound();
  return (
    <CatalogPage
      locale="en"
      landingStrings={en}
      category={category as Category}
    />
  );
}
