import Link from "next/link";
import type { LandingStrings } from "../../../content/strings/types";
import { pageStrings } from "../../../content/strings/pages";
import { localePath, type Locale } from "../../lib/routes";
import { BreadcrumbData, PageFrame } from "./page-frame";

export function LegalPage({
  locale,
  landingStrings,
  kind,
}: {
  locale: Locale;
  landingStrings: LandingStrings;
  kind: "privacy" | "terms";
}) {
  const copy = pageStrings[locale].legal[kind];
  const path = `/${kind}/`;

  return (
    <>
      <BreadcrumbData locale={locale} landingStrings={landingStrings} pageTitle={copy.title} pagePath={path} />
      <PageFrame locale={locale} landingStrings={landingStrings} eyebrow={copy.eyebrow} title={copy.title}>
        <article className="legal-content">
          <p className="content-page-lead">{copy.intro}</p>
          {copy.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.text}</p>
            </section>
          ))}
          <Link className="text-link" href={localePath(locale, "/contact/")}>
            {landingStrings.nav.contact}
          </Link>
        </article>
      </PageFrame>
    </>
  );
}
