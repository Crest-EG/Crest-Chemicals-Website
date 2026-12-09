import { siteConfig } from "../../site.config";
import { localePath, type Locale } from "../lib/routes";

type JsonLdProps = {
  data: Record<string, unknown>;
};

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function GlobalStructuredData({ locale }: { locale: Locale }) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name.en,
    alternateName: siteConfig.name.ar,
    url: siteConfig.url,
    logo: new URL("/brand/crest-mark.svg", siteConfig.url).toString(),
    email: siteConfig.email,
    telephone: siteConfig.phones.map(({ href }) => href),
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.en,
      addressLocality: "Alexandria",
      addressCountry: "EG",
    },
    sameAs: Object.values(siteConfig.social),
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name[locale],
    alternateName: siteConfig.name[locale === "ar" ? "en" : "ar"],
    url: new URL(locale === "ar" ? "/" : "/en/", siteConfig.url).toString(),
    inLanguage: locale === "ar" ? "ar" : "en",
  };

  return (
    <>
      <JsonLd data={organization} />
      <JsonLd data={website} />
    </>
  );
}

export function BreadcrumbStructuredData({
  locale,
  items,
}: {
  locale: Locale;
  items: { name: string; path: string }[];
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: new URL(localePath(locale, item.path), siteConfig.url).toString(),
        })),
        inLanguage: locale,
      }}
    />
  );
}
