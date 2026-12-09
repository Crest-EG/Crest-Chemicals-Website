import Link from "next/link";
import type { Category, PesticideSubtype } from "../../../content/schema";
import type { LandingStrings } from "../../../content/strings/types";
import { productStrings } from "../../../content/strings/products";
import { products } from "../../../content/products";
import { getProductImages } from "../../lib/product-assets";
import { categoryPath, localePath } from "../../lib/routes";
import { BreadcrumbStructuredData } from "../structured-data";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";
import { ProductShelves } from "./product-shelves";

type Props = {
  locale: "ar" | "en";
  landingStrings: LandingStrings;
  category?: Category;
  subtype?: PesticideSubtype;
};

export function CatalogPage({ locale, landingStrings, category, subtype }: Props) {
  const copy = productStrings[locale];
  const title = subtype
    ? copy.catalog.subtypes[subtype]
    : category
      ? copy.catalog.categories[category]
      : copy.catalog.title;
  const cards = products.map((product) => ({
    product,
    ...getProductImages(product),
  }));
  const categoryHref = category
    ? categoryPath(locale, category)
    : localePath(locale, "/products/");
  const breadcrumbItems = [
    { name: landingStrings.nav.home, path: "/" },
    { name: copy.detail.breadcrumb, path: "/products/" },
    ...(category
      ? [{ name: copy.catalog.categories[category], path: `/products/category/${category}/` }]
      : []),
    ...(subtype
      ? [{
          name: copy.catalog.subtypes[subtype],
          path: `/products/category/pesticides/${subtype}/`,
        }]
      : []),
  ];

  return (
    <>
      <BreadcrumbStructuredData locale={locale} items={breadcrumbItems} />
      <a className="skip-link" href="#main-content">{landingStrings.nav.skipLink}</a>
      <SiteHeader locale={locale} strings={landingStrings} />
      <main id="main-content" className="catalog-page">
        <section className="catalog-intro page-gutter" aria-labelledby="catalog-title">
          <nav className="breadcrumb" aria-label={locale === "ar" ? "مسار التنقل" : "Breadcrumb"}>
            <Link href={localePath(locale, "/")}>{landingStrings.nav.home}</Link>
            <span aria-hidden="true">/</span>
            <Link href={localePath(locale, "/products/")}>{copy.detail.breadcrumb}</Link>
            {category && (
              <>
                <span aria-hidden="true">/</span>
                <Link href={categoryHref}>{copy.catalog.categories[category]}</Link>
              </>
            )}
            {subtype && (
              <>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{copy.catalog.subtypes[subtype]}</span>
              </>
            )}
          </nav>
          <span className="eyebrow"><span className="eyebrow-dot" />{landingStrings.featured.eyebrow}</span>
          <h1 id="catalog-title">{title}</h1>
          <p>{copy.catalog.description}</p>
        </section>
        <ProductShelves
          key={`${category ?? "all"}/${subtype ?? "all"}`}
          locale={locale}
          cards={cards}
          initialCategory={category}
          initialSubtype={subtype}
          copy={copy}
          landingStrings={landingStrings}
        />
      </main>
      <SiteFooter locale={locale} strings={landingStrings} />
    </>
  );
}
