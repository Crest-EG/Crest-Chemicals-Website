import Link from "next/link";
import { ArrowUpRight, FileText, FlaskConical, Droplets, Package, MapPin, Tractor } from "lucide-react";
import type { ReactNode } from "react";
import type { Product, Category, PesticideSubtype } from "../../../content/schema";
import type { LandingStrings } from "../../../content/strings/types";
import type { ProductStrings } from "../../../content/strings/products";
import { localePath, productPath } from "../../lib/routes";
import { ProductPackshot } from "./product-packshot";
import { MagneticArrow } from "./magnetic-arrow";
import { LiquidProductLink } from "./liquid-navigation";

type ProductCard = {
  product: Product;
  image: string;
};

type Props = {
  locale: "ar" | "en";
  product: Product;
  image: string;
  related: ProductCard[];
  allProducts: Product[];
  copy: ProductStrings;
  landingStrings: LandingStrings;
  images: Record<string, { main: string; thumb: string }>;
};

type UsageRow = NonNullable<Product["usageMinistry"]>[number];

const originFlags: Record<string, string> = {
  china: "🇨🇳",
  "dominican republic": "🇩🇴",
  greece: "🇬🇷",
  india: "🇮🇳",
  italy: "🇮🇹",
  lithuania: "🇱🇹",
  spain: "🇪🇸",
  taiwan: "🇹🇼",
  turkey: "🇹🇷",
  türkiye: "🇹🇷",
};

function getOriginFlag(country: string) {
  return originFlags[country.trim().toLocaleLowerCase()];
}

function ProductUsageCards({
  rows,
  locale,
  copy,
}: {
  rows: UsageRow[];
  locale: "ar" | "en";
  copy: ProductStrings["detail"]["table"];
}) {
  return (
    <div className="product-usage-cards">
      {rows.map((row, index) => (
        <article className="product-usage-card" key={`${row.crop[locale]}-${index}`}>
          <div className="product-usage-card-heading">
            <span>{copy.crop}</span>
            <h3>{row.crop[locale]}</h3>
          </div>
          <dl>
            <div>
              <dt>{copy.target}</dt>
              <dd>{row.target[locale]}</dd>
            </div>
            <div>
              <dt>{copy.rate}</dt>
              <dd>{row.rate[locale]}</dd>
            </div>
            {rows.some((item) => item.phi) && (
              <div>
                <dt>{copy.phi}</dt>
                <dd>{row.phi?.[locale] ?? "—"}</dd>
              </div>
            )}
          </dl>
        </article>
      ))}
    </div>
  );
}

function DataSection({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`product-data-section${className ? ` ${className}` : ""}`}>
      <h2 className="product-data-section-title">{title}</h2>
      <div className="product-data-body">{children}</div>
    </section>
  );
}

export function ProductDataSections({
  product,
  locale,
  copy,
}: {
  product: Product;
  locale: "ar" | "en";
  copy: ProductStrings;
}) {
  const sections = copy.detail.sections;
  const globalUsageTitle = product.category === "pesticides"
    ? sections.globalUsage
    : sections.applicationRates;
  const ministryRows = product.usageMinistry ?? [];
  const sharedRate = ministryRows.length > 0 && ministryRows.every((row) => row.rate[locale] === ministryRows[0].rate[locale])
    ? ministryRows[0].rate[locale]
    : undefined;
  const quickFacts = [
    ...(product.composition?.length ? [{
      label: sections.composition,
      value: product.composition.map((item) => `${item.ingredient[locale]} ${item.amount}`).join(" · "),
      Icon: FlaskConical,
    }] : []),
    ...(product.formulation ? [{ label: sections.formulation, value: product.formulation, Icon: Droplets }] : []),
    ...(product.variants?.length ? [{
      label: sections.packaging,
      value: product.variants.map(({ size }) => size).join(" · "),
      Icon: Package,
    }] : []),
    ...(product.origin ? [{ label: sections.origin, value: product.origin[locale], Icon: MapPin }] : []),
  ];

  return (
    <section className="product-details" aria-labelledby="product-details-title">
      <header className="product-details-header">
        <h2 id="product-details-title">{copy.detail.dataPanelTitle}</h2>
        {sharedRate && <p className="product-details-rate">{sharedRate}</p>}
      </header>
      <div className="product-details-grid product-specification-grid">
        {product.properties && (
          <DataSection title={sections.properties} className="product-specification-card product-specification-properties">
            <p>{product.properties[locale]}</p>
          </DataSection>
        )}
        {product.modeOfAction && (
          <DataSection title={sections.modeOfAction} className="product-specification-card product-specification-mode">
            <p>{product.modeOfAction[locale]}</p>
          </DataSection>
        )}
        {product.advantages && product.advantages.length > 0 && (
          <DataSection title={sections.advantages} className="product-specification-card product-specification-advantages">
            <ul>
              {product.advantages.map((advantage, index) => (
                <li key={`${advantage[locale]}-${index}`}>{advantage[locale]}</li>
              ))}
            </ul>
          </DataSection>
        )}
        {product.mixingCompatibility && (
          <DataSection title={sections.mixingCompatibility} className="product-specification-card product-specification-mixing">
            <p>{product.mixingCompatibility[locale]}</p>
          </DataSection>
        )}
      </div>
      {(ministryRows.length > 0 || Boolean(product.usageGlobal?.length)) && (
        <div className={`product-recommendations-grid${ministryRows.length && product.usageGlobal?.length ? "" : " product-recommendations-single"}`}>
          {ministryRows.length > 0 && (
            <DataSection title={sections.ministryUsage} className="product-ministry-recommendations">
              <div className="product-ministry-cards">
                {ministryRows.map((row, index) => (
                  <article className="product-ministry-card" key={`${row.crop[locale]}-${index}`}>
                    <dl>
                      <div><dt>{copy.detail.table.crop}</dt><dd>{row.crop[locale]}</dd></div>
                      <div><dt>{copy.detail.table.target}</dt><dd>{row.target[locale]}</dd></div>
                      <div><dt>{copy.detail.table.rate}</dt><dd>{row.rate[locale]}</dd></div>
                      {row.phi && <div><dt>{copy.detail.table.phi}</dt><dd>{row.phi[locale]}</dd></div>}
                    </dl>
                  </article>
                ))}
              </div>
            </DataSection>
          )}
          {product.usageGlobal && product.usageGlobal.length > 0 && (
            <DataSection title={globalUsageTitle} className="product-global-recommendations">
              <ProductUsageCards rows={product.usageGlobal} locale={locale} copy={copy.detail.table} />
            </DataSection>
          )}
        </div>
      )}
      {quickFacts.length > 0 && (
        <ul className="product-detail-facts-strip" aria-label={copy.detail.dataPanelTitle}>
          {quickFacts.map(({ label, value, Icon }) => (
            <li key={label}>
              <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
              <span>{label}</span>
              <strong>{value}</strong>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function getRelatedProducts(
  product: Product,
  allProducts: Product[],
): Product[] {
  const sameGroup = allProducts.filter((candidate) => {
    if (candidate.id === product.id || candidate.category !== product.category) return false;
    return product.subtype ? candidate.subtype === product.subtype : true;
  });
  const sameCategory = allProducts.filter(
    (candidate) => candidate.id !== product.id && candidate.category === product.category,
  );
  const otherProducts = allProducts.filter(
    (candidate) => candidate.id !== product.id && candidate.category !== product.category,
  );
  return [...sameGroup, ...sameCategory, ...otherProducts].filter(
    (candidate, index, list) => list.findIndex((item) => item.id === candidate.id) === index,
  ).slice(0, 4);
}

export function getRelatedProductIds(product: Product, allProducts: Product[]) {
  return getRelatedProducts(product, allProducts).map((item) => item.id);
}

export function ProductDetailContent({
  locale,
  product,
  image,
  related,
  allProducts,
  copy,
  landingStrings,
  images,
}: Props) {
  const category: Category = product.category;
  const subtype: PesticideSubtype | undefined = product.subtype;
  const Arrow = ArrowUpRight;
  const categoryLabel = copy.catalog.categories[category];
  const subtypeLabel = subtype ? copy.catalog.subtypes[subtype] : undefined;
  const relatedById = new Map(related.map(({ product: item, image: src }) => [item.id, src]));
  const relatedProducts = getRelatedProducts(product, allProducts);
  const orderedProducts = [...allProducts].sort((a, b) => a.order - b.order);
  const productIndex = orderedProducts.findIndex((item) => item.id === product.id);
  const previousProduct = orderedProducts[productIndex - 1];
  const nextProduct = orderedProducts[productIndex + 1];

  return (
    <>
    <nav className="product-edge-navigation" aria-label={locale === "ar" ? "التنقل بين المنتجات" : "Product navigation"}>
      {previousProduct && (
        <LiquidProductLink
          className="product-edge-link product-edge-previous"
          href={productPath(locale, previousProduct.id)}
          imageSrc={images[previousProduct.id].main}
          label={`${copy.catalog.previous}: ${previousProduct.name[locale]}`}
          direction={locale === "ar" ? "right" : "left"}
        >
          <MagneticArrow direction={locale === "ar" ? "right" : "left"} />
        </LiquidProductLink>
      )}
      {nextProduct && (
        <LiquidProductLink
          className="product-edge-link product-edge-next"
          href={productPath(locale, nextProduct.id)}
          imageSrc={images[nextProduct.id].main}
          label={`${copy.catalog.next}: ${nextProduct.name[locale]}`}
          direction={locale === "ar" ? "left" : "right"}
        >
          <MagneticArrow direction={locale === "ar" ? "left" : "right"} />
        </LiquidProductLink>
      )}
    </nav>
    <article className="product-detail-content">
      <div className="product-detail-image">
        <ProductPackshot src={image} name={product.name[locale]} priority />
        {product.origin && getOriginFlag(product.origin.en) && (
          <span
            className="product-origin-flag"
            role="img"
            aria-label={`${copy.detail.facts.origin}: ${product.origin[locale]}`}
            title={product.origin[locale]}
          >
            <span aria-hidden="true">{getOriginFlag(product.origin.en)}</span>
            <span>{product.origin[locale]}</span>
          </span>
        )}
      </div>
      <div className="product-detail-info">
        <div className="product-detail-heading">
          <div
            className="product-taxonomy"
            aria-label={locale === "ar" ? "تصنيف المنتج" : "Product category"}
          >
            <span>{categoryLabel}</span>
            {subtypeLabel && (
              <>
                <ArrowUpRight className="directional-arrow product-taxonomy-arrow" size={14} aria-hidden="true" />
                <span>{subtypeLabel}</span>
              </>
            )}
          </div>
          <h1>{product.name[locale]}</h1>
          <p className="product-name-secondary" lang={locale === "ar" ? "en" : "ar"}>
            {product.name[locale === "ar" ? "en" : "ar"]}
          </p>
        </div>
        {product.summary && <p className="product-detail-lead">{product.summary[locale]}</p>}
        {(product.composition?.length || product.formulation || product.variants?.length) ? (
          <div className="product-detail-specs">
            {product.composition && product.composition.length > 0 && (
              <section className="product-detail-spec" aria-labelledby="product-composition-title">
                <h2 id="product-composition-title">{copy.detail.sections.composition}</h2>
                <dl className="product-composition">
                  {product.composition.map((item, index) => (
                    <div key={`${item.ingredient[locale]}-${index}`}>
                      <dt>{item.ingredient[locale]}</dt>
                      <dd>{item.amount}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
            {product.formulation && (
              <section className="product-detail-spec" aria-labelledby="product-formulation-title">
                <h2 id="product-formulation-title">{copy.detail.sections.formulation}</h2>
                <p className="product-detail-spec-value">{product.formulation}</p>
              </section>
            )}
            {product.variants && product.variants.length > 0 && (
              <section className="product-detail-spec" aria-labelledby="product-packaging-title">
                <h2 id="product-packaging-title">{copy.detail.sections.packaging}</h2>
                <ul className="product-size-list">
                  {product.variants.map(({ size }) => <li key={size}>{size}</li>)}
                </ul>
              </section>
            )}
          </div>
        ) : null}
        {product.technicalSheetUrl && (
          <div className="product-detail-actions">
            <a
              className="button button-outline"
              href={product.technicalSheetUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileText size={17} aria-hidden="true" />
              {copy.detail.technicalSheet}
            </a>
          </div>
        )}
        <aside className="product-support-panel">
          <div className="product-support-message">
            <span className="product-support-icon"><Tractor size={25} strokeWidth={1.8} aria-hidden="true" /></span>
            <div>
              <h2>{landingStrings.reasons.items[0].title}</h2>
              <p>{landingStrings.reasons.items[0].text}</p>
            </div>
          </div>
          <Link className="button button-outline" href={localePath(locale, "/contact/")}>
            {copy.detail.technicalSupport}
            <Arrow className="directional-arrow" size={16} aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </article>
      <ProductDataSections product={product} locale={locale} copy={copy} />
      <section className="related-products" aria-labelledby="related-products-title">
        <h2 id="related-products-title">{copy.detail.related}</h2>
        <div className="related-product-grid">
          {relatedProducts.map((item) => (
            <article className="shelf-product catalog-product-card" key={item.id}>
              <LiquidProductLink
                className="shelf-product-link"
                href={productPath(locale, item.id)}
                imageSrc={images[item.id].main}
                label={item.name[locale]}
                direction={(item.order > product.order) === (locale === "en") ? "right" : "left"}
                warmOnMount={false}
                scrollToTop
              >
                <div className="shelf-product-art">
                  <ProductPackshot
                    src={relatedById.get(item.id) ?? "/products/placeholders/bottle.svg"}
                    name={item.name[locale]}
                    sizes="(max-width: 680px) 48vw, (max-width: 1023px) 48vw, 25vw"
                  />
                </div>
                <div className="shelf-product-copy">
                  <span className="shelf-product-category">
                    {item.subtype ? copy.catalog.subtypes[item.subtype] : copy.catalog.categories[item.category]}
                  </span>
                  <h3 className="shelf-product-name">{item.name[locale]}</h3>
                  <p className="shelf-product-description">
                    {item.summary?.[locale] ?? (item.subtype
                      ? copy.catalog.subtypeDescriptions[item.subtype]
                      : copy.catalog.categoryDescriptions[item.category])}
                  </p>
                </div>
              </LiquidProductLink>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
