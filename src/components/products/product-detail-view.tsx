"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { products } from "../../../content/products";
import { productStrings } from "../../../content/strings/products";
import type { LandingStrings } from "../../../content/strings/types";
import { siteConfig } from "../../../site.config";
import { localePath, productPath } from "../../lib/routes";
import { BreadcrumbStructuredData } from "../structured-data";
import { getRelatedProductIds, ProductDetailContent } from "./product-detail-content";

export function ProductDetailView({
  locale, landingStrings, initialId, images,
}: {
  locale: "ar" | "en";
  landingStrings: LandingStrings;
  initialId: string;
  images: Record<string, { main: string; thumb: string }>;
}) {
  const pathname = usePathname();
  const prefix = locale === "en" ? "/en/products/" : "/products/";
  const match = pathname?.startsWith(prefix)
    ? pathname.slice(prefix.length).match(/^([^/]+)\/?$/)
    : null;
  const product = products.find((item) => item.id === (match?.[1] ?? initialId))
    ?? products.find((item) => item.id === initialId)!;
  const copy = productStrings[locale];
  const relatedIds = new Set(getRelatedProductIds(product, products));
  const related = products.filter((item) => relatedIds.has(item.id))
    .map((item) => ({ product: item, image: images[item.id].thumb }));

  useEffect(() => {
    const title = `${product.name[locale]} | ${copy.detail.breadcrumb}`;
    const description = product.summary?.[locale] ?? `${product.name[locale]} — ${copy.catalog.categories[product.category]}`;
    const canonical = new URL(productPath(locale, product.id), siteConfig.url).toString();
    document.title = title;
    const setMeta = (selector: string, value: string) => {
      document.querySelector<HTMLMetaElement>(selector)?.setAttribute("content", value);
    };
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', canonical);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonical);
    for (const language of ["ar", "en"] as const) {
      const href = new URL(productPath(language, product.id), siteConfig.url).toString();
      document.querySelector(`link[rel="alternate"][hreflang="${language}"]`)?.setAttribute("href", href);
      if (language === "ar") document.querySelector('link[rel="alternate"][hreflang="x-default"]')?.setAttribute("href", href);
    }
  }, [product, locale, copy]);

  return (
    <>
      <BreadcrumbStructuredData locale={locale} items={[
        { name: landingStrings.nav.home, path: "/" },
        { name: copy.detail.breadcrumb, path: "/products/" },
        { name: copy.catalog.categories[product.category], path: `/products/category/${product.category}/` },
        { name: product.name[locale], path: `/products/${product.id}/` },
      ]} />
      <main id="main-content" className="product-detail-page page-gutter" data-product-id={product.id} data-liquid-local="true">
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
          image={images[product.id].main}
          related={related}
          allProducts={products}
          images={images}
          copy={copy}
          landingStrings={landingStrings}
        />
      </main>
    </>
  );
}
