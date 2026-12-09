import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { en } from "@content/strings/en";
import { CatalogPage } from "@/components/products/catalog-page";
import { pageMetadata } from "@/lib/seo";
import { productStrings } from "@content/strings/products";
import type { PesticideSubtype } from "@content/schema";

const subtypes: PesticideSubtype[] = [
  "nematicides",
  "fungicides",
  "insecticides",
  "acaricides",
  "herbicides",
];

export const dynamicParams = false;

export function generateStaticParams() {
  return subtypes.map((subtype) => ({ category: "pesticides", subtype }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; subtype: string }>;
}): Promise<Metadata> {
  const { category, subtype } = await params;
  if (category !== "pesticides" || !subtypes.includes(subtype as PesticideSubtype)) notFound();
  const typedSubtype = subtype as PesticideSubtype;
  const copy = productStrings.en.catalog;
  return pageMetadata({
    locale: "en",
    path: `/products/category/pesticides/${typedSubtype}/`,
    title: `${copy.subtypes[typedSubtype]} | Crest Chemicals`,
    description: copy.subtypeDescriptions[typedSubtype],
  });
}

export default async function EnglishPesticideSubtypePage({
  params,
}: {
  params: Promise<{ category: string; subtype: string }>;
}) {
  const { category, subtype } = await params;
  if (category !== "pesticides" || !subtypes.includes(subtype as PesticideSubtype)) notFound();
  return (
    <CatalogPage
      locale="en"
      landingStrings={en}
      category="pesticides"
      subtype={subtype as PesticideSubtype}
    />
  );
}
