import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { products } from "../../content/products";
import { trials } from "../../content/trials";
import type { Category } from "../../content/schema";
import type { LandingStrings } from "../../content/strings/types";
import { siteConfig } from "../../site.config";
import { categoryPath, localePath, productPath } from "../lib/routes";
import { getProductImages } from "../lib/product-assets";
import { HeroStoryBackground } from "./hero-story-background";
import { Reveal } from "./reveal";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { TrialSection } from "./trial-section";
import { WhyCrestSection } from "./why-crest-section";
import { FeaturedProductsScene } from "./featured-products-scene";
import { pageStrings } from "../../content/strings/pages";
import { LandingCta } from "./landing-cta";
import { LandingAbout } from "./landing-about";
import { SupplierStrip } from "./supplier-strip";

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

const categoryImages: Record<Category, string> = {
  pesticides: "/images/categories/Pesticides.webp",
  "growth-regulators": "/images/categories/Growth Regulators.webp",
  fertilizers: "/images/categories/Fertilizers.webp",
  "salinity-treatments": "/images/categories/Salinity Treatments.webp",
};

export function HomePage({ locale, strings }: Props) {
  const categoryCopy = new Map(
    strings.categories.items.map((category) => [category.slug, category]),
  );
  const featuredIds = ["006", "018", "020", "030", "028", "037"];
  const featured = featuredIds.flatMap((id) => {
    const product = products.find((item) => item.id === id);
    return product ? [product] : [];
  });
  const UpArrow = ArrowUpRight;

  return (
    <>
      <a className="skip-link" href="#main-content">{strings.nav.skipLink}</a>
      <SiteHeader locale={locale} strings={strings} overlay />
      <main id="main-content">
        <HeroStoryBackground
          imageAlt={strings.hero.imageAlt}
          actionsLabel={strings.cta.title}
          hero={
            <div className="hero-content page-gutter">
              <div className="hero-copy">
                <span className="eyebrow eyebrow-light">{strings.hero.eyebrow}</span>
                <h1 id="hero-title">{strings.hero.title}</h1>
                <p>{strings.hero.text}</p>
              </div>
            </div>
          }
          actions={
            <div className="hero-actions">
              <Link className="button button-primary quote-trigger" href={`${localePath(locale, "/contact/")}#quote-form`}>
                {strings.nav.quote}
              </Link>
              <a className="button hero-whatsapp-button" href={`${siteConfig.whatsapp}?text=${encodeURIComponent(locale === "ar" ? "مرحبًا، أود الاستفسار عن منتجات كرست." : "Hello, I would like to enquire about Crest products.")}`} target="_blank" rel="noreferrer">
                {strings.cta.whatsapp}
                <UpArrow className="directional-arrow" size={17} aria-hidden="true" />
              </a>
            </div>
          }
        />

        <LandingAbout locale={locale} copy={strings.about} />

        <SupplierStrip locale={locale} />

        <section className="categories-section section-pad" id="categories" aria-labelledby="categories-title">
          <div className="page-gutter">
            <Reveal className="section-heading category-heading">
              <h2 id="categories-title">{strings.categories.title}</h2>
            </Reveal>
            <div className="category-grid">
              {categoryOrder.map((category, index) => {
                const copy = categoryCopy.get(category);
                return (
                  <Reveal key={category} delay={index * 0.045}>
                    <Link className="category-card" href={categoryPath(locale, category)} aria-label={copy?.title}>
                      <Image
                        className="category-card-image"
                        src={categoryImages[category]}
                        alt=""
                        fill
                        sizes="(max-width: 700px) 72vw, (max-width: 1100px) 42vw, 23vw"
                      />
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

        <LandingCta locale={locale} />

      </main>
      <SiteFooter locale={locale} strings={strings} />
    </>
  );
}
