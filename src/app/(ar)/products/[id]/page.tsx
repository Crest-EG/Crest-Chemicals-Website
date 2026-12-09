import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products } from "@content/products";
import { ar } from "@content/strings/ar";
import { ProductPage } from "@/components/products/product-page";
import { pageMetadata } from "@/lib/seo";
import { getProductOpenGraphImage } from "@/lib/product-assets";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...products.map(({ id }) => ({ id })),
    ...(process.env.NODE_ENV === "development" ? [{ id: "__demo" }] : []),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = id === "__demo" && process.env.NODE_ENV === "development"
    ? (await import("@content/dev-product")).demoProduct
    : products.find((item) => item.id === id);
  if (!product) notFound();
  const name = product.name.ar;
  const description =
    product.seo?.description?.ar ??
    `${name} من منتجات كرست للكيماويات. تعرّف على المنتج واطلب عرض سعر.`;
  const image = getProductOpenGraphImage(product);
  return pageMetadata({
    locale: "ar",
    path: `/products/${product.id}/`,
    title: product.seo?.title?.ar ?? `${name} | كرست للكيماويات`,
    description,
    image,
    kind: "article",
  });
}

export default async function ArabicProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = id === "__demo" && process.env.NODE_ENV === "development"
    ? (await import("@content/dev-product")).demoProduct
    : products.find((item) => item.id === id);
  if (!product) notFound();
  return <ProductPage locale="ar" product={product} landingStrings={ar} />;
}
