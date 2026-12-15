"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Category, Product, PesticideSubtype } from "../../../content/schema";
import type { ProductStrings } from "../../../content/strings/products";
import { categoryPath, productPath } from "../../lib/routes";
import { ProductPackshot } from "./product-packshot";

export type ProductCardData = {
  product: Product;
  main: string;
  thumb: string;
};

type Props = {
  locale: "ar" | "en";
  cards: ProductCardData[];
  initialCategory?: Category;
  initialSubtype?: PesticideSubtype;
  copy: ProductStrings;
};

type Filter = {
  category?: Category;
  subtype?: PesticideSubtype;
};

const categoryOrder: Category[] = [
  "pesticides",
  "growth-regulators",
  "fertilizers",
  "salinity-treatments",
];
const subtypeOrder: PesticideSubtype[] = [
  "nematicides",
  "fungicides",
  "insecticides",
  "acaricides",
  "herbicides",
];

export function ProductShelves({
  locale,
  cards,
  initialCategory,
  initialSubtype,
  copy,
}: Props) {
  const router = useRouter();
  const [filter, setFilter] = useState<Filter>({
    category: initialCategory,
    subtype: initialSubtype,
  });
  const catalogCopy = copy.catalog;

  const filteredCards = useMemo(
    () =>
      cards.filter(({ product }) =>
        (!filter.category || product.category === filter.category) &&
        (!filter.subtype || product.subtype === filter.subtype),
      ),
    [cards, filter],
  );
  function selectFilter(nextFilter: Filter) {
    setFilter(nextFilter);
    const href = nextFilter.subtype && nextFilter.category
      ? categoryPath(locale, nextFilter.category, nextFilter.subtype)
      : nextFilter.category
        ? categoryPath(locale, nextFilter.category)
        : locale === "en"
          ? "/en/products/"
          : "/products/";
    router.push(href, { scroll: false });
  }

  return (
    <>
      <section className="product-catalog" aria-label={catalogCopy.filtersLabel}>
        <div className="catalog-action-row">
          <a
            className="catalog-quote-trigger"
            href="https://drive.google.com/file/d/17TYiMcLZx7ctw7SwMuVq6YGHo-qLAvV_/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
          >
            {locale === "ar" ? "كتالوج المنتجات" : "Product Catalog"}
          </a>
        </div>
        <div className="catalog-filter-bar">
          <div className="catalog-tabs" role="group" aria-label={catalogCopy.filtersLabel}>
            <button
              type="button"
              className={!filter.category ? "is-active" : ""}
              aria-pressed={!filter.category}
              onClick={() => selectFilter({})}
            >
              {catalogCopy.all}
            </button>
            {categoryOrder.map((category) => {
              return (
                <button
                  type="button"
                  className={filter.category === category ? "is-active" : ""}
                  aria-pressed={filter.category === category}
                  key={category}
                  onClick={() => selectFilter({ category })}
                >
                  {catalogCopy.categories[category]}
                </button>
              );
            })}
          </div>
          {filter.category === "pesticides" && (
            <div className="catalog-subtype-tabs" role="group" aria-label={catalogCopy.filtersLabel}>
              <button
                type="button"
                className={!filter.subtype ? "is-active" : ""}
                aria-pressed={!filter.subtype}
                onClick={() => selectFilter({ category: "pesticides" })}
              >
                {catalogCopy.categories.pesticides}
              </button>
              {subtypeOrder.map((subtype) => (
                <button
                  type="button"
                  className={filter.subtype === subtype ? "is-active" : ""}
                  aria-pressed={filter.subtype === subtype}
                  key={subtype}
                  onClick={() => selectFilter({ category: "pesticides", subtype })}
                >
                  {catalogCopy.subtypes[subtype]}
                </button>
              ))}
            </div>
          )}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${filter.category ?? "all"}/${filter.subtype ?? "all"}`}
            className="product-shelf-grid"
            id="product-shelves"
            aria-label={catalogCopy.shelfLabel}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: "easeInOut" }}
          >
            {filteredCards.map((card) => (
              <article
                className="shelf-product catalog-product-card"
                key={card.product.id}
              >
                <Link
                  className="shelf-product-link"
                  href={productPath(locale, card.product.id)}
                  aria-label={`${catalogCopy.openProduct}: ${card.product.name[locale]}`}
                  prefetch={false}
                >
                  <div className="shelf-product-art">
                    <ProductPackshot
                      src={card.thumb}
                      name={card.product.name[locale]}
                      sizes="(max-width: 680px) 48vw, (max-width: 1023px) 31vw, (max-width: 1279px) 23vw, 18vw"
                    />
                  </div>
                  <div className="shelf-product-copy">
                    <span className="shelf-product-category">
                      {card.product.subtype
                        ? copy.catalog.subtypes[card.product.subtype]
                        : copy.catalog.categories[card.product.category]}
                    </span>
                    <h2 className="shelf-product-name">{card.product.name[locale]}</h2>
                    <p className="shelf-product-description">
                      {card.product.summary?.[locale] ?? (card.product.subtype
                        ? copy.catalog.subtypeDescriptions[card.product.subtype]
                        : copy.catalog.categoryDescriptions[card.product.category])}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
        {filteredCards.length === 0 && <p className="catalog-empty">{catalogCopy.empty}</p>}
      </section>
    </>
  );
}
