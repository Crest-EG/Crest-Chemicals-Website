import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products } from "@content/products";
import { en } from "@content/strings/en";
import { ProductPage } from "@/components/products/product-page";
import { pageMetadata } from "@/lib/seo";
import { productStrings } from "@content/strings/products";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ id }) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((item) => item.id === id);
  if (!product) notFound();
  return pageMetadata({ locale: "en", path: `/products/${id}/`, title: `${product.name.en} | ${productStrings.en.detail.breadcrumb}`, description: product.summary?.en ?? `${product.name.en} — ${productStrings.en.catalog.categories[product.category]}`, image: `/products/${id}/main.webp`, kind: "article" });
}

export default async function EnglishProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!products.some((product) => product.id === id)) notFound();
  return <ProductPage locale="en" landingStrings={en} itemId={id} />;
}
