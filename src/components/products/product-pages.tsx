import Link from "next/link";
import { products } from "../../../content/products";
import type { Category, PesticideSubtype, Product } from "../../../content/schema";
import { productStrings } from "../../../content/strings/products";
import type { LandingStrings } from "../../../content/strings/types";
import { getProductImages } from "../../lib/product-assets";
import { categoryPath, localePath } from "../../lib/routes";
import { BreadcrumbStructuredData } from "../structured-data";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";
import { getRelatedProductIds, ProductDetailContent } from "./product-detail-content";
import { ProductShelves } from "./product-shelves";

type Props = {
  locale: "ar" | "en";
  landingStrings: LandingStrings;
  category?: Category;
  subtype?: PesticideSubtype;
};

export function CatalogPrototype({ locale, landingStrings, category, subtype }: Props) {
  const copy = productStrings[locale];
  const title = copy.catalog.title;
  const description = copy.catalog.description;
  const cards = getProductCards();

  return (
    <>
      <BreadcrumbStructuredData
        locale={locale}
        items={[
          { name: landingStrings.nav.home, path: localePath(locale, "/") },
          { name: copy.detail.breadcrumb, path: localePath(locale, "/products/") },
          ...(category ? [{ name: copy.catalog.categories[category], path: categoryPath(locale, category) }] : []),
          ...(subtype ? [{ name: copy.catalog.subtypes[subtype], path: categoryPath(locale, "pesticides", subtype) }] : []),
        ]}
      />
      <a className="skip-link" href="#main-content">{landingStrings.nav.skipLink}</a>
      <SiteHeader locale={locale} strings={landingStrings} />
      <main id="main-content" className="catalog-page">
        <section className="catalog-intro page-gutter" aria-labelledby="catalog-title">
          <span className="eyebrow">{landingStrings.featured.eyebrow}</span>
          <h1 id="catalog-title">{title}</h1>
          <p>{description}</p>
        </section>
        <ProductShelves
          key={`${category ?? "all"}/${subtype ?? "all"}`}
          locale={locale}
          cards={cards}
          initialCategory={category}
          initialSubtype={subtype}
          copy={copy}
        />
      </main>
      <SiteFooter locale={locale} strings={landingStrings} />
    </>
  );
}

function getProductCards() {
  return products.map((product) => ({ product, ...getProductImages(product) }));
}

export function ProductDetailPrototype({
  locale,
  landingStrings,
  product,
  allProducts,
}: {
  locale: "ar" | "en";
  landingStrings: LandingStrings;
  product: Product;
  allProducts: Product[];
}) {
  const copy = productStrings[locale];
  const relatedIds = new Set(getRelatedProductIds(product, allProducts));
  const related = allProducts
    .filter((candidate) => relatedIds.has(candidate.id))
    .map((item) => ({ product: item, image: getProductImages(item).thumb }));
  const image = getProductImages(product).main;
  const typeLabel = product.typeLabel?.[locale] ?? (product.subtype
    ? copy.catalog.subtypes[product.subtype]
    : copy.catalog.categories[product.category]);
  const path = `/products/${product.id}/`;

  return (
    <>
      <BreadcrumbStructuredData
        locale={locale}
        items={[
          { name: landingStrings.nav.home, path: localePath(locale, "/") },
          { name: copy.detail.breadcrumb, path: localePath(locale, "/products/") },
          { name: typeLabel, path: categoryPath(locale, product.category) },
          { name: product.name[locale], path },
        ]}
      />
      <a className="skip-link" href="#main-content">{landingStrings.nav.skipLink}</a>
      <SiteHeader locale={locale} strings={landingStrings} />
      <main id="main-content" className="product-detail-page page-gutter" data-product-id={product.id}>
        <nav className="breadcrumb" aria-label={locale === "ar" ? "مسار التنقل" : "Breadcrumb"}>
          <Link href={localePath(locale, "/")}>{landingStrings.nav.home}</Link>
          <span aria-hidden="true">/</span>
          <Link href={localePath(locale, "/products/")}>{copy.detail.breadcrumb}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name[locale]}</span>
        </nav>
        <ProductDetailContent
          locale={locale}
          product={product}
          image={image}
          related={related}
          allProducts={allProducts}
          copy={copy}
          landingStrings={landingStrings}
        />
      </main>
      <SiteFooter locale={locale} strings={landingStrings} />
    </>
  );
}
