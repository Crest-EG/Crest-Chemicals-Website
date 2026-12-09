import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  Sprout,
} from "lucide-react";
import { products } from "../../content/products";
import { trials } from "../../content/trials";
import type { Category } from "../../content/schema";
import type { LandingStrings } from "../../content/strings/types";
import { siteConfig } from "../../site.config";
import { categoryPath, localePath, productPath } from "../lib/routes";
import { QuoteDialog } from "./quote-dialog";
import { Reveal } from "./reveal";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { TrialSection } from "./trial-section";
import { pageStrings } from "../../content/strings/pages";

type Props = {
  locale: "ar" | "en";
  strings: LandingStrings;
};

const categoryOrder: Category[] = [
  "pesticides",
  "growth-regulators",
  "fertilizers",
  "salinity-treatments",
];

function ProductArt({ index, title }: { index: number; title: string }) {
  const heights = [118, 144, 126, 152, 132, 112];
  const height = heights[index % heights.length];

  return (
    <svg
      className="product-art"
      viewBox={`0 0 170 ${height + 30}`}
      role="img"
      aria-label={title}
      focusable="false"
    >
      <defs>
        <linearGradient id={`label-${index}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#24408a" />
          <stop offset="1" stopColor="#41bbec" />
        </linearGradient>
        <filter id={`shadow-${index}`} x="-30%" y="-20%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      <ellipse cx="85" cy={height + 16} rx="48" ry="7" fill="#152954" opacity=".18" filter={`url(#shadow-${index})`} />
      {index % 3 === 0 ? (
        <g>
          <path d={`M61 18h48v10h9v${height - 46}q0 12-12 12H64q-12 0-12-12V28h9z`} fill="#fff" stroke="#cfdded" strokeWidth="2" />
          <rect x="68" y="12" width="34" height="9" rx="3" fill="#dbe9f5" />
          <rect x="60" y="62" width="57" height="46" rx="4" fill={`url(#label-${index})`} />
        </g>
      ) : index % 3 === 1 ? (
        <g>
          <path d={`M58 14h54l8 13v${height - 38}l-9 13H57l-8-13V27z`} fill="#fff" stroke="#cfdded" strokeWidth="2" />
          <path d="M58 14h54l8 13H50z" fill="#edf5fb" />
          <rect x="57" y="55" width="55" height="48" rx="3" fill={`url(#label-${index})`} />
        </g>
      ) : (
        <g>
          <path d={`M51 34 85 17l34 17v${height - 31}L85 ${height + 1}l-34-17z`} fill="#fff" stroke="#cfdded" strokeWidth="2" />
          <path d={`m51 34 34 17 34-17M85 51v${height - 33}`} fill="none" stroke="#c6d6e8" strokeWidth="2" />
          <path d={`m57 66 28 14 28-14v${height - 44}L85 ${height - 8} 57 ${height - 22}z`} fill={`url(#label-${index})`} />
        </g>
      )}
      <path d={`M70 ${height - 22}h36`} stroke="#fff" strokeWidth="2" opacity=".85" />
      <path d={`M74 ${height - 13}h28`} stroke="#fff" strokeWidth="1.5" opacity=".55" />
      <path d={`M82 ${height + 5}h7`} stroke="#24408a" strokeWidth="2" opacity=".45" />
    </svg>
  );
}

export function HomePage({ locale, strings }: Props) {
  const categoryCopy = new Map(
    strings.categories.items.map((category) => [category.slug, category]),
  );
  const featured = products.filter((product) => product.featured).slice(0, 6);
  const isArabic = locale === "ar";
  const NextArrow = isArabic ? ArrowLeft : ArrowRight;
  const UpArrow = isArabic ? ArrowUpLeft : ArrowUpRight;

  return (
    <>
      <a className="skip-link" href="#main-content">{strings.nav.skipLink}</a>
      <SiteHeader locale={locale} strings={strings} />
      <main id="main-content">
        <section className="hero-section" aria-labelledby="hero-title">
          <Image
            className="hero-image"
            src="/images/field-hero.jpg"
            alt={strings.hero.imageAlt}
            fill
            priority
            sizes="100vw"
          />
          <div className="hero-shade" />
          <div className="hero-content page-gutter">
            <div className="hero-copy">
              <span className="eyebrow eyebrow-light">
                <span className="eyebrow-dot" />
                {strings.hero.eyebrow}
              </span>
              <h1 id="hero-title">{strings.hero.title}</h1>
              <p>{strings.hero.text}</p>
              <div className="hero-actions">
                <Link className="button button-light" href={localePath(locale, "/products/")}>
                  {strings.hero.browse}
                  <NextArrow size={18} aria-hidden="true" />
                </Link>
                <QuoteDialog locale={locale} strings={strings} />
              </div>
            </div>
            <a className="hero-scroll" href="#about">
              <span>{strings.hero.scroll}</span>
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            <span className="hero-index" aria-hidden="true">01 / 04</span>
          </div>
        </section>

        <section className="about-section page-gutter" id="about" aria-labelledby="about-title">
          <Reveal className="about-copy">
            <span className="eyebrow"><span className="eyebrow-dot" />{strings.about.eyebrow}</span>
            <h2 id="about-title">{strings.about.title}</h2>
            <p>{strings.about.text}</p>
            <Link className="text-link" href={localePath(locale, "/about/")}>
              {strings.about.link}
              <UpArrow size={17} aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal className="about-landscape" delay={0.12}>
            <Image
              src="/images/field-hero.jpg"
              alt={strings.hero.imageAlt}
              fill
              sizes="(max-width: 760px) 100vw, 48vw"
            />
            <span className="landscape-label">
              <Sprout size={16} aria-hidden="true" />
              {strings.about.label}
            </span>
          </Reveal>
        </section>

        <section className="categories-section section-pad" id="categories" aria-labelledby="categories-title">
          <div className="page-gutter">
            <Reveal className="section-heading">
              <span className="eyebrow"><span className="eyebrow-dot" />{strings.categories.eyebrow}</span>
              <h2 id="categories-title">{strings.categories.title}</h2>
            </Reveal>
            <div className="category-list">
              {categoryOrder.map((category, index) => {
                const copy = categoryCopy.get(category);
                const count = products.filter((product) => product.category === category).length;
                return (
                  <Reveal key={category} delay={index * 0.045}>
                    <Link className="category-row" href={categoryPath(locale, category)}>
                      <span className="category-number">{String(index + 1).padStart(2, "0")}</span>
                      <span className="category-name">{copy?.title}</span>
                      <span className="category-description">{copy?.description}</span>
                      <span className="category-count">{String(count).padStart(2, "0")}</span>
                      <span className="category-arrow" aria-hidden="true"><NextArrow size={19} /></span>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="featured-section section-pad" id="products" aria-labelledby="featured-title">
          <div className="page-gutter">
            <Reveal className="section-heading featured-heading">
              <div>
                <span className="eyebrow"><span className="eyebrow-dot" />{strings.featured.eyebrow}</span>
                <h2 id="featured-title">{strings.featured.title}</h2>
              </div>
              <Link className="text-link desktop-only-link" href={localePath(locale, "/products/")}>
                {strings.featured.link}
                <UpArrow size={17} aria-hidden="true" />
              </Link>
            </Reveal>
            <div className="featured-grid">
              {featured.map((product, index) => (
                <Reveal key={product.id} className="featured-item" delay={index * 0.035}>
                  <Link className="featured-product" href={productPath(locale, product.id)}>
                    <div className="featured-pack-area">
                      <ProductArt index={index} title={product.name[locale]} />
                      <div className="shelf-plank" />
                    </div>
                    <div className="featured-product-caption">
                      <span>{product.name[locale]}</span>
                      <span className="featured-number">{product.id}</span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
            <Link className="text-link mobile-only-link" href={localePath(locale, "/products/")}>
              {strings.featured.link}
              <UpArrow size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="why-section section-pad" id="why" aria-labelledby="why-title">
          <div className="page-gutter why-layout">
            <Reveal className="why-intro">
              <span className="eyebrow eyebrow-light"><span className="eyebrow-dot" />{strings.reasons.eyebrow}</span>
              <h2 id="why-title">{strings.reasons.title}</h2>
              <p>{strings.about.text}</p>
            </Reveal>
            <div className="why-stack">
              {strings.reasons.items.map((item, index) => (
                <Reveal key={item.number} className="why-card-wrap">
                  <article
                    className="why-card"
                    style={{ top: `calc(82px + ${index * 13}px)` }}
                  >
                    <span className="why-number">{item.number}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                    <span className="why-mark" aria-hidden="true"><Sprout size={22} /></span>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <TrialSection locale={locale} copy={pageStrings[locale].trials} trials={trials} />

        <section className="cta-section page-gutter" id="contact" aria-labelledby="cta-title">
          <Reveal className="cta-panel">
            <div className="cta-copy">
              <span className="eyebrow eyebrow-light"><span className="eyebrow-dot" />{strings.cta.eyebrow}</span>
              <h2 id="cta-title">{strings.cta.title}</h2>
              <p>{strings.cta.text}</p>
              <div className="cta-actions">
                <QuoteDialog locale={locale} strings={strings} />
                <a className="button button-outline-light" href={`${siteConfig.whatsapp}?text=${encodeURIComponent(locale === "ar" ? "مرحبًا، أود الاستفسار عن منتجات كرست." : "Hello, I would like to enquire about Crest products.")}`} target="_blank" rel="noreferrer">
                  {strings.cta.whatsapp}
                  <UpArrow size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="cta-orbit" aria-hidden="true">
              <div className="orbit-ring orbit-ring-one" />
              <div className="orbit-ring orbit-ring-two" />
              <Sprout size={58} strokeWidth={1.1} />
            </div>
          </Reveal>
        </section>
      </main>
      <SiteFooter locale={locale} strings={strings} />
    </>
  );
}
