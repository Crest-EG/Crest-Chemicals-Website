"use client";

import Link from "next/link";
import type { LandingStrings } from "../../content/strings/types";
import { localePath } from "../lib/routes";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

type Props = {
  locale: "ar" | "en";
  strings: LandingStrings;
  kind: "notFound" | "error";
  reset?: () => void;
};

export function FallbackPage({ locale, strings, kind, reset }: Props) {
  const content = kind === "notFound" ? strings.notFound : strings.error;
  const eyebrow = kind === "notFound" ? strings.notFound.eyebrow : "";

  return (
    <>
      {kind === "error" && <meta name="robots" content="noindex,follow" />}
      <SiteHeader locale={locale} strings={strings} />
      <main className="fallback-main page-gutter">
        <div className="fallback-content">
          {eyebrow && (
            <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
          )}
          <h1>{content.title}</h1>
          <p>{content.text}</p>
          <div className="fallback-actions">
            {reset && (
              <button className="button button-primary" type="button" onClick={reset}>
                {strings.error.retry}
              </button>
            )}
            <Link className="button button-primary" href={localePath(locale, "/")}>
              {strings.notFound.home}
            </Link>
            <Link className="button button-light" href={localePath(locale, "/products/")}>
              {strings.notFound.products}
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter locale={locale} strings={strings} />
    </>
  );
}
