import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products } from "@content/products";
import { ar } from "@content/strings/ar";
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
  return pageMetadata({ locale: "ar", path: `/products/${id}/`, title: `${product.name.ar} | ${productStrings.ar.detail.breadcrumb}`, description: product.summary?.ar ?? `${product.name.ar} — ${productStrings.ar.catalog.categories[product.category]}`, image: `/products/${id}/main.webp`, kind: "article" });
}

export default async function ArabicProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!products.some((product) => product.id === id)) notFound();
  return <ProductPage locale="ar" landingStrings={ar} itemId={id} />;
}
