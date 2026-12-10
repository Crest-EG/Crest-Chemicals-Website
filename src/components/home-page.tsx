import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
} from "lucide-react";
import { products } from "../../content/products";
import { trials } from "../../content/trials";
import type { Category } from "../../content/schema";
import type { LandingStrings } from "../../content/strings/types";
import { siteConfig } from "../../site.config";
import { categoryPath, localePath, productPath } from "../lib/routes";
import { getProductImages } from "../lib/product-assets";
import { MagneticAction } from "./magnetic-action";
import { HeroStoryBackground } from "./hero-story-background";
import { QuoteDialog } from "./quote-dialog";
import { Reveal } from "./reveal";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { TrialSection } from "./trial-section";
import { WordRoll } from "./word-roll";
import { WhyCrestSection } from "./why-crest-section";
import { FeaturedProductsScene } from "./featured-products-scene";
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

export function HomePage({ locale, strings }: Props) {
  const categoryCopy = new Map(
    strings.categories.items.map((category) => [category.slug, category]),
  );
  const featured = products.filter((product) => product.featured || product.id === "002").slice(0, 7);
  const isArabic = locale === "ar";
  const NextArrow = isArabic ? ArrowLeft : ArrowRight;
  const UpArrow = isArabic ? ArrowUpLeft : ArrowUpRight;

  return (
    <>
      <a className="skip-link" href="#main-content">{strings.nav.skipLink}</a>
      <SiteHeader locale={locale} strings={strings} overlay />
      <main id="main-content">
        <HeroStoryBackground>
          <section className="hero-section" aria-labelledby="hero-title">
            <div className="hero-content page-gutter">
              <div className="hero-copy">
                <span className="eyebrow eyebrow-light">
                  {strings.hero.eyebrow}
                </span>
                <h1 id="hero-title" aria-label={strings.hero.title}>
                  {strings.hero.titleLead}<WordRoll words={strings.hero.titleWords} direction={isArabic ? "rtl" : "ltr"} />
                </h1>
                <p>{strings.hero.text}</p>
              </div>
            </div>
          </section>

          <section className="hero-cta-section" id="contact" aria-label={strings.cta.title}>
            <div className="scene-cta-actions">
              <MagneticAction>
                <QuoteDialog locale={locale} strings={strings} />
              </MagneticAction>
              <MagneticAction>
                <a className="button scene-cta-secondary" href={`${siteConfig.whatsapp}?text=${encodeURIComponent(locale === "ar" ? "مرحبًا، أود الاستفسار عن منتجات كرست." : "Hello, I would like to enquire about Crest products.")}`} target="_blank" rel="noreferrer">
                  {strings.cta.whatsapp}
                  <UpArrow size={17} aria-hidden="true" />
                </a>
              </MagneticAction>
            </div>
          </section>
        </HeroStoryBackground>

        <section className="about-section page-gutter" id="about" aria-labelledby="about-title">
          <Reveal className="about-copy">
            <span className="eyebrow">{strings.about.eyebrow}</span>
            <h2 id="about-title">{strings.about.title}</h2>
            <p>{strings.about.text}</p>
            <Link className="text-link" href={localePath(locale, "/about/")}>
              {strings.about.link}
              <UpArrow size={17} aria-hidden="true" />
            </Link>
          </Reveal>
        </section>

        <section className="categories-section section-pad" id="categories" aria-labelledby="categories-title">
          <div className="page-gutter">
            <Reveal className="section-heading">
              <span className="eyebrow">{strings.categories.eyebrow}</span>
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

        <FeaturedProductsScene
          locale={locale}
          eyebrow={strings.featured.eyebrow}
          title={strings.featured.title}
          linkLabel={strings.featured.link}
          linkHref={localePath(locale, "/products/")}
          items={featured.map((product) => ({
            id: product.id,
            name: product.name[locale],
            href: productPath(locale, product.id),
            image: getProductImages(product).main,
          }))}
        />

        <WhyCrestSection copy={strings.reasons} intro={strings.about.text} />

        <TrialSection locale={locale} copy={pageStrings[locale].trials} trials={trials} />

      </main>
      <SiteFooter locale={locale} strings={strings} />
    </>
  );
}
