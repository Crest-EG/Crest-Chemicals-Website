import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Product } from "../../content/schema";

const publicDirectory = join(process.cwd(), "public");

function findImage(id: string, name: "main" | "thumb") {
  const directory = join(publicDirectory, "products", id);
  for (const extension of ["webp", "png"]) {
    const file = `${name}.${extension}`;
    if (existsSync(join(directory, file))) return `/products/${id}/${file}`;
  }
  return null;
}

export function getProductImages(product: Product) {
  const placeholder = `/products/placeholders/${product.pack ?? "bottle"}.svg`;
  const main = findImage(product.id, "main") ?? placeholder;
  const thumb = findImage(product.id, "thumb") ?? findImage(product.id, "main") ?? main;
  return { main, thumb };
}

export function getProductOpenGraphImage(product: Product) {
  return findImage(product.id, "main") ?? "/og-default.png";
}
