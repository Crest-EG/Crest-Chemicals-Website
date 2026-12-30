import { products } from "../../../content/products";
import type { Category, PesticideSubtype, Product } from "../../../content/schema";
import { productStrings } from "../../../content/strings/products";
import type { LandingStrings } from "../../../content/strings/types";
import { getProductImages } from "../../lib/product-assets";
import { categoryPath, localePath } from "../../lib/routes";
import { BreadcrumbStructuredData } from "../structured-data";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";
import { ProductDetailView } from "./product-detail-view";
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
  const images = Object.fromEntries(allProducts.map((item) => [item.id, getProductImages(item)]));

  return (
    <>
      <a className="skip-link" href="#main-content">{landingStrings.nav.skipLink}</a>
      <SiteHeader locale={locale} strings={landingStrings} />
      <ProductDetailView
        locale={locale}
        landingStrings={landingStrings}
        initialId={product.id}
        images={images}
      />
      <SiteFooter locale={locale} strings={landingStrings} />
    </>
  );
}
