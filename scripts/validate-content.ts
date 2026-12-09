import { existsSync } from "node:fs";
import { join } from "node:path";
import { products } from "../content/products";

const expectedCounts = {
  pesticides: 36,
  "growth-regulators": 13,
  fertilizers: 17,
  "salinity-treatments": 2,
} as const;

if (products.length !== 68) {
  throw new Error(`Expected 68 catalog products, found ${products.length}.`);
}

const ids = new Set(products.map((product) => product.id));
if (ids.size !== products.length) {
  throw new Error("Product IDs must be unique.");
}

for (const [index, product] of products.entries()) {
  if (product.order !== index + 1 || product.id !== String(index + 1).padStart(3, "0")) {
    throw new Error(`Unexpected catalog order or ID at position ${index + 1}.`);
  }
  if (product.category !== "pesticides" && product.subtype) {
    throw new Error(`Product ${product.id} has a pesticide subtype outside the pesticides category.`);
  }
}

for (const [category, expected] of Object.entries(expectedCounts)) {
  const actual = products.filter((product) => product.category === category).length;
  if (actual !== expected) {
    throw new Error(`Expected ${expected} ${category} products, found ${actual}.`);
  }
}

const missingDetails = products.filter(
  (product) =>
    !product.summary &&
    !product.composition &&
    !product.usageMinistry &&
    !product.usageGlobal,
).length;

console.log(`Validated ${products.length} catalog products across 4 categories.`);
console.warn(`${missingDetails} products still need verified technical details from Crest.`);

const publicDirectory = join(process.cwd(), "public", "products");
const missingPackshots = products.filter(
  ({ id }) =>
    !existsSync(join(publicDirectory, id, "main.webp")) &&
    !existsSync(join(publicDirectory, id, "main.png")),
).length;
console.warn(`${missingPackshots} products use generated packshot placeholders.`);
