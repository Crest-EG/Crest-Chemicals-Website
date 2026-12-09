import { ArrowUpRight, Youtube } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { LandingStrings } from "../../content/strings/types";
import { siteConfig } from "../../site.config";
import { categoryPath, localePath } from "../lib/routes";
import { LocaleSwitchLink } from "./locale-switch-link";

type Props = {
  locale: "ar" | "en";
  strings: LandingStrings;
};

export function SiteFooter({ locale, strings }: Props) {
  const year = new Date().getFullYear();
  const homeHref = localePath(locale, "/");

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand-lockup footer-lockup" href={homeHref}>
            <Image src="/brand/crest-mark.svg" alt="" width={48} height={48} />
            <span className="brand-word">
              <strong>{strings.siteName}</strong>
            </span>
          </Link>
          <p>{strings.footer.note}</p>
          <div className="social-links" aria-label={strings.footer.social}>
            <a href={siteConfig.social.linkedin} aria-label={strings.footer.socialNames.linkedin} target="_blank" rel="noreferrer">
              <span className="social-letter">in</span>
            </a>
            <a href={siteConfig.social.youtube} aria-label={strings.footer.socialNames.youtube} target="_blank" rel="noreferrer">
              <Youtube className="social-play" aria-hidden="true" />
            </a>
            <a href={siteConfig.social.facebook} aria-label={strings.footer.socialNames.facebook} target="_blank" rel="noreferrer">
              <span className="social-letter">f</span>
            </a>
            <a href={siteConfig.social.x} aria-label={strings.footer.socialNames.x} target="_blank" rel="noreferrer">
              <span className="social-letter">X</span>
            </a>
          </div>
        </div>
        <div className="footer-links">
          <h2>{strings.footer.links}</h2>
          <Link href={homeHref}>{strings.nav.home}</Link>
          <Link href={localePath(locale, "/products/")}>{strings.nav.products}</Link>
          <Link href={localePath(locale, "/about/")}>{strings.nav.about}</Link>
          <Link href={localePath(locale, "/contact/")}>{strings.nav.contact}</Link>
          <Link href={localePath(locale, "/privacy/")}>{strings.nav.privacy}</Link>
          <Link href={localePath(locale, "/terms/")}>{strings.nav.terms}</Link>
        </div>
        <div className="footer-links">
          <h2>{strings.footer.categories}</h2>
          {strings.categories.items.map((category) => (
            <Link key={category.slug} href={categoryPath(locale, category.slug)}>
              {category.title}
            </Link>
          ))}
        </div>
        <div className="footer-contact">
          <h2>{strings.footer.contact}</h2>
          {siteConfig.phones.map((phone) => (
            <a key={phone.href} href={`tel:${phone.href}`}>{phone.display}</a>
          ))}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <p>{strings.footer.address}</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {year} {strings.siteName}. {strings.footer.rights}</span>
        <div className="footer-bottom-actions">
          <LocaleSwitchLink locale={locale} className="footer-language">
            {strings.nav.language}
          </LocaleSwitchLink>
          <a href="#top" className="back-to-top">
            {strings.nav.home}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
