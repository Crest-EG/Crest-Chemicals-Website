import Link from "next/link";
import type { Product } from "../../../content/schema";
import type { LandingStrings } from "../../../content/strings/types";
import { productStrings } from "../../../content/strings/products";
import { products } from "../../../content/products";
import { siteConfig } from "../../../site.config";
import { getProductImages } from "../../lib/product-assets";
import { categoryPath, localePath } from "../../lib/routes";
import { BreadcrumbStructuredData, JsonLd } from "../structured-data";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";
import { getRelatedProductIds, ProductDetailContent } from "./product-detail-content";

type Props = {
  locale: "ar" | "en";
  product: Product;
  landingStrings: LandingStrings;
};

export function ProductPage({ locale, product, landingStrings }: Props) {
  const copy = productStrings[locale];
  const productImage = getProductImages(product).main;
  const relatedIds = new Set(getRelatedProductIds(product, products));
  const related = products
    .filter((item) => relatedIds.has(item.id))
    .map((item) => ({ product: item, image: getProductImages(item).thumb }));
  const categoryHref = categoryPath(locale, product.category, product.subtype);
  const description =
    product.seo?.description?.[locale] ??
    product.summary?.[locale] ??
    `${product.name[locale]} — ${landingStrings.siteName}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name[locale],
          description,
          image: new URL(productImage, siteConfig.url).toString(),
          brand: { "@type": "Brand", name: "Crest" },
          category: copy.catalog.categories[product.category],
        }}
      />
      <BreadcrumbStructuredData
        locale={locale}
        items={[
          { name: landingStrings.nav.home, path: "/" },
          { name: copy.detail.breadcrumb, path: "/products/" },
          { name: copy.catalog.categories[product.category], path: `/products/category/${product.category}/` },
          { name: product.name[locale], path: `/products/${product.id}/` },
        ]}
      />
      <a className="skip-link" href="#main-content">{landingStrings.nav.skipLink}</a>
      <SiteHeader locale={locale} strings={landingStrings} />
      <main id="main-content" className="product-detail-page page-gutter">
        <nav className="breadcrumb" aria-label={locale === "ar" ? "مسار التنقل" : "Breadcrumb"}>
          <Link href={localePath(locale, "/")}>{landingStrings.nav.home}</Link>
          <span aria-hidden="true">/</span>
          <Link href={localePath(locale, "/products/")}>{copy.detail.breadcrumb}</Link>
          <span aria-hidden="true">/</span>
          <Link href={categoryHref}>{copy.catalog.categories[product.category]}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name[locale]}</span>
        </nav>
        <ProductDetailContent
          locale={locale}
          product={product}
          image={productImage}
          related={related}
          allProducts={products}
          copy={copy}
          landingStrings={landingStrings}
        />
      </main>
      <SiteFooter locale={locale} strings={landingStrings} />
    </>
  );
}
