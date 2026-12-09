import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ar } from "@content/strings/ar";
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
  const copy = productStrings.ar.catalog;
  return pageMetadata({
    locale: "ar",
    path: `/products/category/pesticides/${typedSubtype}/`,
    title: `${copy.subtypes[typedSubtype]} | كرست للكيماويات`,
    description: copy.subtypeDescriptions[typedSubtype],
  });
}

export default async function ArabicPesticideSubtypePage({
  params,
}: {
  params: Promise<{ category: string; subtype: string }>;
}) {
  const { category, subtype } = await params;
  if (category !== "pesticides" || !subtypes.includes(subtype as PesticideSubtype)) notFound();
  return (
    <CatalogPage
      locale="ar"
      landingStrings={ar}
      category="pesticides"
      subtype={subtype as PesticideSubtype}
    />
  );
}
