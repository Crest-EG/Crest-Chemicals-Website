import { notFound } from "next/navigation";
import { products } from "../../../content/products";
import type { LandingStrings } from "../../../content/strings/types";
import { ProductDetailPrototype } from "./product-pages";

export function ProductPage({
  locale,
  landingStrings,
  itemId,
}: {
  locale: "ar" | "en";
  landingStrings: LandingStrings;
  itemId: string;
}) {
  const product = products.find((item) => item.id === itemId);
  if (!product) notFound();

  return (
    <ProductDetailPrototype
      locale={locale}
      landingStrings={landingStrings}
      product={product}
      allProducts={products}
    />
  );
}
