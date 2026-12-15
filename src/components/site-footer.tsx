import { ArrowUp, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { LandingStrings } from "../../content/strings/types";
import { siteConfig } from "../../site.config";
import { localePath } from "../lib/routes";
import { LocaleSwitchLink } from "./locale-switch-link";
import { MagneticAction } from "./magnetic-action";

type Props = {
  locale: "ar" | "en";
  strings: LandingStrings;
};

export function SiteFooter({ locale, strings }: Props) {
  const year = new Date().getFullYear();
  const homeHref = localePath(locale, "/");

  return (
    <footer className="site-footer">
      <div className="footer-cta">
        <Link className="brand-lockup footer-lockup" href={homeHref} aria-label={strings.siteName} data-scroll-to-top>
          <Image src="/brand/crest-horizontal-light.svg" alt="" width={250} height={100} />
        </Link>
        <MagneticAction>
          <Link className={`footer-talk${locale === "ar" ? " footer-talk-ar" : ""}`} href={localePath(locale, "/contact/")}>
            <span>{locale === "ar" ? "خلّينا نتكلم" : "Let’s talk"}</span>
            <ArrowUpRight className="directional-arrow" size={25} aria-hidden="true" />
          </Link>
        </MagneticAction>
      </div>
      <div className="footer-main">
        <div className="footer-brand">
          <h2 className="footer-brand-title">
            <Image
              src="/brand/crest-english-wordmark.svg"
              alt={strings.siteName}
              width={915}
              height={108}
            />
          </h2>
          <p>{strings.footer.note}</p>
        </div>
        <div className="footer-address">
          <h2>{locale === "ar" ? "العنوان" : "Address"}</h2>
          <p>{strings.footer.address}</p>
        </div>
        <div className="footer-reach">
          <div className="footer-contact-block">
            <h2>{locale === "ar" ? "الهاتف" : "Phone"}</h2>
            {siteConfig.phones.map((phone) => (
              <a key={phone.href} href={`tel:${phone.href}`}>{phone.display}</a>
            ))}
          </div>
          <div className="footer-contact-block">
            <h2>{locale === "ar" ? "البريد الإلكتروني" : "Email"}</h2>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <a href="#top" className="back-to-top">
          <span className="back-to-top-icon"><ArrowUp size={17} aria-hidden="true" /></span>
          {locale === "ar" ? "العودة للأعلى" : "Back to top"}
        </a>
        <nav className="footer-nav" aria-label={strings.footer.links}>
          <Link href={homeHref} data-scroll-to-top>{strings.nav.home}</Link>
          <Link href={localePath(locale, "/about/")} scroll={false}>{strings.nav.about}</Link>
          <Link href={localePath(locale, "/products/")} data-scroll-to-top>{strings.nav.products}</Link>
          <Link href={localePath(locale, "/contact/")} scroll={false}>{strings.nav.contact}</Link>
        </nav>
        <div className="social-links" aria-label={strings.footer.social}>
          <a href={siteConfig.social.x} aria-label={strings.footer.socialNames.x} target="_blank" rel="noreferrer"><span className="social-x">𝕏</span></a>
          <a href={siteConfig.social.facebook} aria-label={strings.footer.socialNames.facebook} target="_blank" rel="noreferrer"><span className="social-letter">f</span></a>
          <a href={siteConfig.social.youtube} aria-label={strings.footer.socialNames.youtube} target="_blank" rel="noreferrer"><span className="social-youtube">▶</span></a>
          <a href={siteConfig.social.linkedin} aria-label={strings.footer.socialNames.linkedin} target="_blank" rel="noreferrer"><span className="social-letter social-linkedin">in</span></a>
        </div>
      </div>
      <div className="footer-wordmark" aria-hidden="true">
        <Image src="/brand/crest-english-wordmark.svg" alt="" width={915} height={108} />
      </div>
      <div className="footer-legal">
        <span>© {year} {strings.siteName}. {strings.footer.rights}</span>
        <span className="footer-legal-links">
          <Link href={localePath(locale, "/privacy/")}>{strings.nav.privacy}</Link>
          <Link href={localePath(locale, "/terms/")}>{strings.nav.terms}</Link>
          <LocaleSwitchLink locale={locale} className="footer-language">{strings.nav.language}</LocaleSwitchLink>
        </span>
      </div>
    </footer>
  );
}
