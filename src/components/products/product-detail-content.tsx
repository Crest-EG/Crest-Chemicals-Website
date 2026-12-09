import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight, FileText } from "lucide-react";
import type { ReactNode } from "react";
import type { Product, Category, PesticideSubtype } from "../../../content/schema";
import type { LandingStrings } from "../../../content/strings/types";
import type { ProductStrings } from "../../../content/strings/products";
import { productPath } from "../../lib/routes";
import { QuoteDialog } from "../quote-dialog";
import { ProductPackshot } from "./product-packshot";

type ProductCard = {
  product: Product;
  image: string;
};

type Props = {
  locale: "ar" | "en";
  product: Product;
  image: string;
  related: ProductCard[];
  allProducts: Product[];
  copy: ProductStrings;
  landingStrings: LandingStrings;
};

type UsageRow = NonNullable<Product["usageMinistry"]>[number];

function ProductTable({
  rows,
  locale,
  copy,
}: {
  rows: UsageRow[];
  locale: "ar" | "en";
  copy: ProductStrings["detail"]["table"];
}) {
  return (
    <div className="product-table-wrap">
      <table className="product-table">
        <thead>
          <tr>
            <th scope="col">{copy.crop}</th>
            <th scope="col">{copy.target}</th>
            <th scope="col">{copy.rate}</th>
            {rows.some((row) => row.phi) && <th scope="col">{copy.phi}</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={`${row.crop[locale]}-${index}`}>
              <td data-label={copy.crop}>{row.crop[locale]}</td>
              <td data-label={copy.target}>{row.target[locale]}</td>
              <td data-label={copy.rate}>{row.rate[locale]}</td>
              {rows.some((item) => item.phi) && (
                <td data-label={copy.phi}>{row.phi?.[locale] ?? "—"}</td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DataSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <details className="product-info-accordion">
      <summary>{title}</summary>
      <div className="product-info-body">{children}</div>
    </details>
  );
}

export function ProductDataSections({
  product,
  locale,
  copy,
}: {
  product: Product;
  locale: "ar" | "en";
  copy: ProductStrings;
}) {
  const sections = copy.detail.sections;
  const hasPackaging = product.variants?.length || product.origin;

  return (
    <div className="product-info-sections">
      {product.summary && (
        <DataSection title={sections.summary}>
          <p>{product.summary[locale]}</p>
        </DataSection>
      )}
      {product.composition && product.composition.length > 0 && (
        <DataSection title={sections.composition}>
          <dl className="product-composition">
            {product.composition.map((item, index) => (
              <div key={`${item.ingredient[locale]}-${index}`}>
                <dt>{item.ingredient[locale]}</dt>
                <dd>{item.amount}</dd>
              </div>
            ))}
          </dl>
        </DataSection>
      )}
      {product.formulation && (
        <DataSection title={sections.formulation}>
          <p>{product.formulation}</p>
        </DataSection>
      )}
      {product.properties && (
        <DataSection title={sections.properties}>
          <p>{product.properties[locale]}</p>
        </DataSection>
      )}
      {product.modeOfAction && (
        <DataSection title={sections.modeOfAction}>
          <p>{product.modeOfAction[locale]}</p>
        </DataSection>
      )}
      {product.advantages && product.advantages.length > 0 && (
        <DataSection title={sections.advantages}>
          <ul>
            {product.advantages.map((advantage, index) => (
              <li key={`${advantage[locale]}-${index}`}>{advantage[locale]}</li>
            ))}
          </ul>
        </DataSection>
      )}
      {product.mixingCompatibility && (
        <DataSection title={sections.mixingCompatibility}>
          <p>{product.mixingCompatibility[locale]}</p>
        </DataSection>
      )}
      {product.usageMinistry && product.usageMinistry.length > 0 && (
        <DataSection title={sections.ministryUsage}>
          <ProductTable rows={product.usageMinistry} locale={locale} copy={copy.detail.table} />
        </DataSection>
      )}
      {product.usageGlobal && product.usageGlobal.length > 0 && (
        <DataSection title={sections.globalUsage}>
          <ProductTable rows={product.usageGlobal} locale={locale} copy={copy.detail.table} />
        </DataSection>
      )}
      {hasPackaging && (
        <DataSection title={sections.packaging}>
          {product.variants && product.variants.length > 0 && (
            <ul className="product-size-list">
              {product.variants.map(({ size }) => <li key={size}>{size}</li>)}
            </ul>
          )}
          {product.origin && (
            <p><strong>{sections.origin}: </strong>{product.origin[locale]}</p>
          )}
        </DataSection>
      )}
    </div>
  );
}

function getRelatedProducts(
  product: Product,
  allProducts: Product[],
): Product[] {
  const sameGroup = allProducts.filter((candidate) => {
    if (candidate.id === product.id || candidate.category !== product.category) return false;
    return product.subtype ? candidate.subtype === product.subtype : true;
  });
  const sameCategory = allProducts.filter(
    (candidate) => candidate.id !== product.id && candidate.category === product.category,
  );
  const otherProducts = allProducts.filter(
    (candidate) => candidate.id !== product.id && candidate.category !== product.category,
  );
  return [...sameGroup, ...sameCategory, ...otherProducts].filter(
    (candidate, index, list) => list.findIndex((item) => item.id === candidate.id) === index,
  ).slice(0, 4);
}

export function getRelatedProductIds(product: Product, allProducts: Product[]) {
  return getRelatedProducts(product, allProducts).map((item) => item.id);
}

export function ProductDetailContent({
  locale,
  product,
  image,
  related,
  allProducts,
  copy,
  landingStrings,
}: Props) {
  const category: Category = product.category;
  const subtype: PesticideSubtype | undefined = product.subtype;
  const typeLabel =
    product.typeLabel?.[locale] ??
    (subtype ? copy.catalog.subtypes[subtype] : copy.catalog.categories[category]);
  const Arrow = locale === "ar" ? ArrowUpRight : ArrowUpLeft;
  const relatedById = new Map(related.map(({ product: item, image: src }) => [item.id, src]));
  const relatedProducts = getRelatedProducts(product, allProducts);

  return (
    <article className="product-detail-content">
      <div className="product-detail-heading">
        <span className="eyebrow">{typeLabel}</span>
        <h1>{product.name[locale]}</h1>
        <p className="product-name-secondary" lang={locale === "ar" ? "en" : "ar"}>
          {product.name[locale === "ar" ? "en" : "ar"]}
        </p>
        <span className="product-code">{copy.detail.productCode} · {product.id}</span>
      </div>
      <div className="product-detail-image">
        <ProductPackshot src={image} name={product.name[locale]} priority />
        <div className="shelf-plank" aria-hidden="true" />
      </div>
      <div className="product-detail-summary">
        {product.summary && <p>{product.summary[locale]}</p>}
        <div className="product-detail-actions">
          <QuoteDialog
            locale={locale}
            strings={landingStrings}
            product={product}
            triggerLabel={copy.detail.requestQuote}
          />
          {product.technicalSheetUrl && (
            <a
              className="button button-outline"
              href={product.technicalSheetUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileText size={17} aria-hidden="true" />
              {copy.detail.technicalSheet}
            </a>
          )}
        </div>
      </div>
      <ProductDataSections product={product} locale={locale} copy={copy} />
      <section className="related-products" aria-labelledby="related-products-title">
        <h2 id="related-products-title">{copy.detail.related}</h2>
        <div className="related-product-grid">
          {relatedProducts.map((item) => (
            <Link
              className="related-product-card"
              href={productPath(locale, item.id)}
              key={item.id}
              prefetch={false}
            >
              <div className="related-product-art">
                <ProductPackshot
                  src={relatedById.get(item.id) ?? "/products/placeholders/bottle.svg"}
                  name={item.name[locale]}
                />
              </div>
              <span>{item.name[locale]}</span>
              <Arrow size={16} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
