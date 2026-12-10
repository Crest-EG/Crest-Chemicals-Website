"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Languages } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { products } from "../../content/products";
import type { LandingStrings } from "../../content/strings/types";
import type { Category, PesticideSubtype } from "../../content/schema";
import { categoryPath, localizedPath, localePath, productPath } from "../lib/routes";
import { QuoteDialog } from "./quote-dialog";

type Props = {
  locale: "ar" | "en";
  strings: LandingStrings;
  overlay?: boolean;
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

function LanguageSwitcher({
  locale,
  href,
  label,
  onClick,
}: {
  locale: "ar" | "en";
  href: string;
  label: string;
  onClick?: () => void;
}) {
  const targetLocale = locale === "ar" ? "en" : "ar";

  return (
    <Link
      className="language-switch"
      href={href}
      lang={targetLocale}
      aria-label={label}
      title={label}
      onClick={onClick}
    >
      <Languages className="language-switch-icon" size={18} aria-hidden="true" />
      <span>{label}</span>
    </Link>
  );
}

export function SiteHeader({ locale, strings, overlay = false }: Props) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selected, setSelected] = useState<Category>("pesticides");
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const selectedProducts = products.filter((product) => product.category === selected);
  const selectedCategory = strings.categories.items.find(
    (category) => category.slug === selected,
  );

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (openTimer.current) clearTimeout(openTimer.current);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  function scheduleOpen() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    openTimer.current = setTimeout(() => setMenuOpen(true), 120);
  }

  function scheduleClose() {
    if (openTimer.current) clearTimeout(openTimer.current);
    closeTimer.current = setTimeout(() => setMenuOpen(false), 150);
  }

  function closeMenus() {
    setMenuOpen(false);
    setMobileOpen(false);
  }

  const switchPath = pathname?.includes("_not-found") || pathname === "/404"
    ? "/"
    : pathname ?? "/";
  const switchHref = localizedPath(locale === "ar" ? "en" : "ar", switchPath);
  const homeHref = localePath(locale, "/");
  const productsHref = localePath(locale, "/products/");
  const aboutHref = localePath(locale, "/about/");
  const contactHref = localePath(locale, "/contact/");

  return (
    <header className={`site-header${overlay ? " site-header-overlay" : ""}`}>
      <div className="header-inner">
        <Link className="brand-lockup" href={homeHref} aria-label={strings.siteName} data-scroll-to-top>
          <Image src="/brand/crest-horizontal.svg" alt="" width={250} height={100} priority />
        </Link>
        <nav className="desktop-nav" aria-label={strings.nav.navigation}>
          <Link href={homeHref} data-scroll-to-top>{strings.nav.home}</Link>
          <div
            className="mega-menu-wrap"
            onMouseEnter={scheduleOpen}
            onMouseLeave={scheduleClose}
            onFocus={scheduleOpen}
          >
            <button
              className="nav-menu-trigger"
              type="button"
              aria-expanded={menuOpen}
              aria-haspopup="true"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {strings.nav.products}
              <ChevronDown size={16} aria-hidden="true" />
            </button>
            {menuOpen && (
              <div className="mega-menu" role="region" aria-label={strings.nav.products}>
                <div className="mega-rail">
                  <Link
                    className="mega-all-link"
                    href={productsHref}
                    data-scroll-to-top
                    onClick={closeMenus}
                  >
                    {strings.nav.products}
                    <span>{products.length.toString().padStart(2, "0")}</span>
                  </Link>
                  {categoryOrder.map((category) => {
                    const copy = strings.categories.items.find((item) => item.slug === category);
                    const count = products.filter((product) => product.category === category).length;
                    return (
                      <button
                        key={category}
                        className={`mega-category ${selected === category ? "is-selected" : ""}`}
                        type="button"
                        onMouseEnter={() => setSelected(category)}
                        onFocus={() => setSelected(category)}
                        onClick={() => setSelected(category)}
                      >
                        {copy?.title}
                        <span>{count.toString().padStart(2, "0")}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="mega-products" aria-live="polite">
                  <div className="mega-heading">
                    <span className="eyebrow">{strings.nav.products}</span>
                    <Link href={categoryPath(locale, selected)} onClick={closeMenus}>
                      {selectedCategory?.title}
                    </Link>
                  </div>
                  {selected === "pesticides" ? (
                    <div className="mega-subtypes">
                      {subtypeOrder.map((subtype) => {
                        const label = strings.categories.subtypeLabels[subtype];
                        const subtypeProducts = selectedProducts.filter(
                          (product) => product.subtype === subtype,
                        );
                        return (
                          <section key={subtype}>
                            <Link
                              className="mega-subtype-title"
                              href={categoryPath(locale, "pesticides", subtype)}
                              onClick={closeMenus}
                            >
                              {label}
                            </Link>
                            <div className="mega-subtype-products">
                              {subtypeProducts.map((product) => (
                                <Link
                                  className="mega-product-link"
                                  href={productPath(locale, product.id)}
                                  key={product.id}
                                  onClick={closeMenus}
                                >
                                  {product.name[locale]}
                                </Link>
                              ))}
                            </div>
                          </section>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="mega-product-list">
                      {selectedProducts.map((product) => (
                        <Link
                          className="mega-product-link"
                          href={productPath(locale, product.id)}
                          key={product.id}
                          onClick={closeMenus}
                        >
                          {product.name[locale]}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
          <Link href={aboutHref} scroll={false}>{strings.nav.about}</Link>
          <Link href={contactHref} scroll={false}>{strings.nav.contact}</Link>
        </nav>
        <div className="header-actions">
          <LanguageSwitcher locale={locale} href={switchHref} label={strings.nav.language} />
          <QuoteDialog locale={locale} strings={strings} triggerClassName="header-quote" />
          <button
            className="mobile-menu-toggle"
            type="button"
            aria-label={mobileOpen ? strings.quoteDialog.close : strings.nav.openMenu}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            <span className="mobile-menu-icon" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>
      {mobileOpen && (
        <nav className="mobile-drawer" aria-label={strings.nav.openMenu}>
          <Link href={homeHref} data-scroll-to-top onClick={closeMenus}>{strings.nav.home}</Link>
          <div className="mobile-accordions">
            {categoryOrder.map((category) => {
              const copy = strings.categories.items.find((item) => item.slug === category);
              const categoryProducts = products.filter((product) => product.category === category);
              return (
                <details key={category}>
                  <summary>
                    {copy?.title}
                    <ChevronDown size={18} aria-hidden="true" />
                  </summary>
                  {category === "pesticides"
                    ? subtypeOrder.map((subtype) => {
                        const label = strings.categories.subtypeLabels[subtype];
                        return (
                        <details className="mobile-subtype" key={subtype}>
                          <summary>
                            {label}
                            <ChevronDown size={16} aria-hidden="true" />
                          </summary>
                          <Link
                            className="mobile-subtype-all"
                            href={categoryPath(locale, "pesticides", subtype)}
                            onClick={closeMenus}
                          >
                            {strings.categories.link}
                          </Link>
                          {categoryProducts
                            .filter((product) => product.subtype === subtype)
                            .map((product) => (
                              <Link
                                key={product.id}
                                href={productPath(locale, product.id)}
                                onClick={closeMenus}
                              >
                                {product.name[locale]}
                              </Link>
                            ))}
                        </details>
                        );
                      })
                    : categoryProducts.map((product) => (
                        <Link
                          key={product.id}
                          href={productPath(locale, product.id)}
                          onClick={closeMenus}
                        >
                          {product.name[locale]}
                        </Link>
                      ))}
                </details>
              );
            })}
          </div>
          <Link href={aboutHref} scroll={false} onClick={closeMenus}>{strings.nav.about}</Link>
          <Link href={contactHref} scroll={false} onClick={closeMenus}>{strings.nav.contact}</Link>
          <LanguageSwitcher locale={locale} href={switchHref} label={strings.nav.language} onClick={closeMenus} />
        </nav>
      )}
    </header>
  );
}
