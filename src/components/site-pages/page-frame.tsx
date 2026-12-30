import type { LandingStrings } from "../../../content/strings/types";
import { localePath, type Locale } from "../../lib/routes";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";
import { BreadcrumbStructuredData } from "../structured-data";

export function PageFrame({
  locale,
  landingStrings,
  eyebrow,
  title,
  children,
}: {
  locale: Locale;
  landingStrings: LandingStrings;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <a className="skip-link" href="#main-content">{landingStrings.nav.skipLink}</a>
      <SiteHeader locale={locale} strings={landingStrings} />
      <main id="main-content" className="site-content-page page-gutter">
        <div className="content-page-heading">
          {eyebrow.trim() && <span className="eyebrow">{eyebrow}</span>}
          <h1>{title}</h1>
        </div>
        {children}
      </main>
      <SiteFooter locale={locale} strings={landingStrings} />
    </>
  );
}

export function BreadcrumbData({
  locale,
  landingStrings,
  pageTitle,
  pagePath,
}: {
  locale: Locale;
  landingStrings: LandingStrings;
  pageTitle: string;
  pagePath: string;
}) {
  return (
    <BreadcrumbStructuredData
      locale={locale}
      items={[
        { name: landingStrings.nav.home, path: localePath(locale, "/") },
        { name: pageTitle, path: localePath(locale, pagePath) },
      ]}
    />
  );
}

