"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import type { Category, Product, PesticideSubtype } from "../../../content/schema";
import type { LandingStrings } from "../../../content/strings/types";
import type { ProductStrings } from "../../../content/strings/products";
import { categoryPath, productPath } from "../../lib/routes";
import { ProductPackshot } from "./product-packshot";
import { ProductDataSections } from "./product-detail-content";
import { QuoteDialog } from "../quote-dialog";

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
  landingStrings: LandingStrings;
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
  landingStrings,
}: Props) {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pointerStart = useRef<number | null>(null);
  const [filter, setFilter] = useState<Filter>({
    category: initialCategory,
    subtype: initialSubtype,
  });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const catalogCopy = copy.catalog;
  const detailCopy = copy.detail;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selectedId && dialog && !dialog.open) dialog.showModal();
    if (!selectedId && dialog?.open) dialog.close();
  }, [selectedId]);

  useEffect(() => {
    function onPopState() {
      setSelectedId(null);
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const filteredCards = useMemo(
    () =>
      cards.filter(({ product }) =>
        (!filter.category || product.category === filter.category) &&
        (!filter.subtype || product.subtype === filter.subtype),
      ),
    [cards, filter],
  );
  const selectedIndex = filteredCards.findIndex(({ product }) => product.id === selectedId);
  const selectedCard = selectedIndex >= 0 ? filteredCards[selectedIndex] : undefined;
  const previousCard =
    selectedIndex >= 0
      ? filteredCards[(selectedIndex - 1 + filteredCards.length) % filteredCards.length]
      : undefined;
  const nextCard =
    selectedIndex >= 0
      ? filteredCards[(selectedIndex + 1) % filteredCards.length]
      : undefined;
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
    document.getElementById("product-shelves")?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  function openProduct(event: MouseEvent<HTMLAnchorElement>, card: ProductCardData) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !window.matchMedia("(min-width: 900px)").matches
    ) {
      return;
    }

    event.preventDefault();
    const basePath = window.location.pathname;
    window.history.pushState(
      { crestProductOverlay: true, crestProductBasePath: basePath },
      "",
      productPath(locale, card.product.id),
    );
    setSelectedId(card.product.id);
  }

  const closeProduct = useCallback(() => {
    if (window.history.state?.crestProductOverlay) {
      window.history.back();
      return;
    }
    const basePath = window.history.state?.crestProductBasePath ?? `/${locale === "en" ? "en/" : ""}products/`;
    window.history.replaceState(null, "", basePath);
    setSelectedId(null);
  }, [locale]);

  const moveSelection = useCallback((direction: -1 | 1) => {
    if (!selectedCard || filteredCards.length < 2) return;
    const nextIndex = (selectedIndex + direction + filteredCards.length) % filteredCards.length;
    const card = filteredCards[nextIndex];
    window.history.replaceState(
      { ...window.history.state, crestProductOverlay: true },
      "",
      productPath(locale, card.product.id),
    );
    setSelectedId(card.product.id);
  }, [filteredCards, locale, selectedCard, selectedIndex]);

  useEffect(() => {
    if (!selectedId) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeProduct();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveSelection(locale === "ar" ? 1 : -1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        moveSelection(locale === "ar" ? -1 : 1);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [closeProduct, locale, moveSelection, selectedId]);

  function onSwipeStart(event: PointerEvent<HTMLDivElement>) {
    pointerStart.current = event.clientX;
  }

  function onSwipeEnd(event: PointerEvent<HTMLDivElement>) {
    if (pointerStart.current === null) return;
    const delta = event.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(delta) < 56) return;
    const nextDirection = locale === "ar" ? -1 : 1;
    moveSelection(delta < 0 ? nextDirection : (nextDirection * -1) as -1 | 1);
  }

  return (
    <>
      <section className="product-catalog" aria-label={catalogCopy.filtersLabel}>
        <div className="catalog-filter-bar">
          <div className="catalog-tabs" role="group" aria-label={catalogCopy.filtersLabel}>
            <button
              type="button"
              className={!filter.category ? "is-active" : ""}
              aria-pressed={!filter.category}
              onClick={() => selectFilter({})}
            >
              {catalogCopy.all}
              <span>{cards.length}</span>
            </button>
            {categoryOrder.map((category) => {
              const count = cards.filter(({ product }) => product.category === category).length;
              return (
                <button
                  type="button"
                  className={filter.category === category ? "is-active" : ""}
                  aria-pressed={filter.category === category}
                  key={category}
                  onClick={() => selectFilter({ category })}
                >
                  {catalogCopy.categories[category]}
                  <span>{count}</span>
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
        <div className="catalog-result-count" aria-live="polite">
          <span>{filteredCards.length} {catalogCopy.productCount}</span>
          <span className="catalog-result-rule" aria-hidden="true" />
        </div>
        <div className="product-shelf-grid" id="product-shelves" aria-label={catalogCopy.shelfLabel}>
          <AnimatePresence mode="popLayout">
            {filteredCards.map((card, index) => (
              <motion.article
                className="shelf-product"
                key={card.product.id}
                layout
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: reduceMotion ? 0 : 0.24, delay: reduceMotion ? 0 : (index % 5) * 0.025 }}
              >
                <Link
                  className="shelf-product-link"
                  href={productPath(locale, card.product.id)}
                  aria-label={`${catalogCopy.openProduct}: ${card.product.name[locale]}`}
                  onClick={(event) => openProduct(event, card)}
                  prefetch={false}
                >
                  <motion.div
                    className="shelf-product-art"
                    layoutId={`product-packshot-${card.product.id}`}
                    transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.2, 0.75, 0.25, 1] }}
                  >
                    <ProductPackshot
                      src={card.thumb}
                      name={card.product.name[locale]}
                      sizes="(max-width: 680px) 48vw, (max-width: 1023px) 31vw, (max-width: 1279px) 23vw, 18vw"
                    />
                  </motion.div>
                  <div className="shelf-product-plank" aria-hidden="true" />
                  <span className="shelf-product-name">{card.product.name[locale]}</span>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
        {filteredCards.length === 0 && <p className="catalog-empty">{catalogCopy.empty}</p>}
      </section>

      <dialog
        className="product-zoom-dialog"
        ref={dialogRef}
        aria-label={selectedCard ? `${catalogCopy.openProduct}: ${selectedCard.product.name[locale]}` : undefined}
        onCancel={(event) => {
          event.preventDefault();
          closeProduct();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeProduct();
        }}
      >
        <AnimatePresence mode="wait">
          {selectedCard && (
            <motion.div
              className="product-zoom-layout"
              key={selectedCard.product.id}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 8 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
              dir={locale === "ar" ? "rtl" : "ltr"}
            >
              <button
                className="product-zoom-close"
                type="button"
                aria-label={catalogCopy.close}
                onClick={closeProduct}
              >
                <X size={21} aria-hidden="true" />
              </button>
              <div
                className="product-zoom-stage"
                onPointerDown={onSwipeStart}
                onPointerUp={onSwipeEnd}
                onPointerCancel={() => { pointerStart.current = null; }}
              >
                {previousCard && (
                  <button
                    className="product-neighbor product-neighbor-previous"
                    type="button"
                    aria-label={catalogCopy.previous}
                    onClick={() => moveSelection(-1)}
                  >
                    <ProductPackshot
                      src={previousCard.thumb}
                      name={previousCard.product.name[locale]}
                    />
                  </button>
                )}
                <button
                  className="product-zoom-arrow product-zoom-arrow-previous"
                  type="button"
                  aria-label={catalogCopy.previous}
                  onClick={() => moveSelection(-1)}
                  disabled={filteredCards.length < 2}
                >
                  {locale === "ar" ? <ChevronRight /> : <ChevronLeft />}
                </button>
                <motion.div
                  className="product-zoom-packshot"
                  layoutId={`product-packshot-${selectedCard.product.id}`}
                  transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.2, 0.75, 0.25, 1] }}
                >
                  <ProductPackshot
                    src={selectedCard.main}
                    name={selectedCard.product.name[locale]}
                    sizes="(max-width: 899px) 90vw, 38vw"
                    priority
                  />
                </motion.div>
                <button
                  className="product-zoom-arrow product-zoom-arrow-next"
                  type="button"
                  aria-label={catalogCopy.next}
                  onClick={() => moveSelection(1)}
                  disabled={filteredCards.length < 2}
                >
                  {locale === "ar" ? <ChevronLeft /> : <ChevronRight />}
                </button>
                {nextCard && (
                  <button
                    className="product-neighbor product-neighbor-next"
                    type="button"
                    aria-label={catalogCopy.next}
                    onClick={() => moveSelection(1)}
                  >
                    <ProductPackshot
                      src={nextCard.thumb}
                      name={nextCard.product.name[locale]}
                    />
                  </button>
                )}
              </div>
              <section className="product-zoom-details" aria-labelledby="product-zoom-title">
                <span className="eyebrow">
                  {selectedCard.product.subtype
                    ? copy.catalog.subtypes[selectedCard.product.subtype]
                    : copy.catalog.categories[selectedCard.product.category]}
                </span>
                <h2 id="product-zoom-title">{selectedCard.product.name[locale]}</h2>
                <p className="product-name-secondary" lang={locale === "ar" ? "en" : "ar"}>
                  {selectedCard.product.name[locale === "ar" ? "en" : "ar"]}
                </p>
                <span className="product-code">{detailCopy.productCode} · {selectedCard.product.id}</span>
                {selectedCard.product.summary && (
                  <p className="product-zoom-summary">{selectedCard.product.summary[locale]}</p>
                )}
                <div className="product-detail-actions">
                  <QuoteDialog
                    locale={locale}
                    strings={landingStrings}
                    product={selectedCard.product}
                    triggerLabel={detailCopy.requestQuote}
                  />
                  <Link
                    className="button button-outline"
                    href={productPath(locale, selectedCard.product.id)}
                    onClick={closeProduct}
                  >
                    {locale === "ar" ? "صفحة المنتج" : "Product page"}
                  </Link>
                </div>
                <ProductDataSections
                  product={selectedCard.product}
                  locale={locale}
                  copy={copy}
                />
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </>
  );
}
