import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { suppliers } from "../../content/suppliers";
import type { LandingStrings } from "../../content/strings/types";
import { pageStrings } from "../../content/strings/pages";
import { siteConfig } from "../../site.config";
import { localePath, type Locale } from "../lib/routes";
import { QuoteForm } from "./quote-form";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { BreadcrumbStructuredData, JsonLd } from "./structured-data";
import { AboutScrollImage } from "./about-scroll-image";
import { FaqAccordion } from "./faq-accordion";
import { AnimatedContent } from "./animated-content";

type PageStrings = (typeof pageStrings)[Locale];

function PageFrame({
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

function BreadcrumbData({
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

export function AboutPage({
  locale,
  landingStrings,
}: {
  locale: Locale;
  landingStrings: LandingStrings;
}) {
  const copy = pageStrings[locale].about;
  const Arrow = ArrowUpRight;

  return (
    <>
      <BreadcrumbData locale={locale} landingStrings={landingStrings} pageTitle={copy.title} pagePath="/about/" />
      <PageFrame locale={locale} landingStrings={landingStrings} eyebrow={copy.eyebrow} title={copy.title}>
        <div className="about-page-layout">
          <section className="about-intro-grid">
            <AnimatedContent className="about-intro-copy" distance={54} blur={3}>
              <p className="content-page-lead">{copy.intro}</p>
              <Link className="button button-primary about-contact-link" href={localePath(locale, "/contact/")} scroll={false}>
                {copy.contactLink}
                <Arrow className="directional-arrow" size={18} aria-hidden="true" />
              </Link>
            </AnimatedContent>
            <AnimatedContent className="about-intro-image-motion" direction="horizontal" distance={72}>
              <AboutScrollImage
                src="/images/about/about.webp"
                alt={locale === "ar" ? "حقول زراعية" : "Agricultural fields"}
                width={1600}
                height={1132}
                className="about-intro-image"
                priority
              />
            </AnimatedContent>
          </section>

          <section aria-label={copy.strengthsLabel}>
            <AnimatedContent className="about-page-pillars" stagger={0.14} distance={44} wipe="up">
              {[copy.supportTitle, copy.sourcingTitle, copy.paymentTitle].map((heading, index) => {
                const descriptions = [copy.supportText, copy.sourcingText, copy.paymentText];
                const cards = [
                  {
                    src: "/images/about/field-support.webp",
                    alt: locale === "ar" ? "جرار زراعي يعمل في الحقل" : "Agricultural tractor working in the field",
                    width: 1600,
                    height: 706,
                  },
                  {
                    src: "/images/about/global-sourcing.webp",
                    alt: locale === "ar" ? "منتجات مستوردة عبر وسائل الشحن العالمية" : "Imported goods transported through global shipping",
                    width: 1600,
                    height: 915,
                  },
                  {
                    src: "/images/about/flexible-payment.webp",
                    alt: locale === "ar" ? "مزارع يتفقد محصوله في الحقل" : "Farmer inspecting crops in the field",
                    width: 1200,
                    height: 2141,
                  },
                ];
                return (
                  <article className="about-pillar" key={heading}>
                    <AboutScrollImage
                      src={cards[index].src}
                      alt={cards[index].alt}
                      width={cards[index].width}
                      height={cards[index].height}
                      className="about-pillar-image"
                    />
                    <div className="about-pillar-copy">
                      <span className="about-pillar-index">{String(index + 1).padStart(2, "0")}</span>
                      <h2>{heading}</h2>
                      <p>{descriptions[index]}</p>
                    </div>
                  </article>
                );
              })}
            </AnimatedContent>
          </section>

          <section aria-label={copy.visionMissionLabel}>
            <AnimatedContent className="about-story-grid" stagger={0.18} distance={58} blur={2}>
              <article className="about-story-card">
                <div className="about-story-copy">
                  <span className="eyebrow">{copy.visionTitle}</span>
                  <p>{copy.visionText}</p>
                </div>
                <AboutScrollImage
                  src="/images/about/field-support.webp"
                  alt={locale === "ar" ? "دعم فني في الحقل" : "Technical support in the field"}
                  width={1200}
                  height={2141}
                  className="about-story-image"
                />
              </article>
              <article className="about-story-card about-story-card-reverse">
                <div className="about-story-copy">
                  <span className="eyebrow">{copy.missionTitle}</span>
                  <p>{copy.missionText}</p>
                </div>
                <AboutScrollImage
                  src="/images/about/about-end.webp"
                  alt={locale === "ar" ? "توافر المنتجات الزراعية" : "Agricultural product availability"}
                  width={1600}
                  height={1067}
                  className="about-story-image-last"
                />
              </article>
            </AnimatedContent>
          </section>

          <section className="supplier-section" aria-labelledby="supplier-heading">
            <div className="supplier-section-heading">
              <span className="eyebrow">{locale === "ar" ? "OUR SUPPLIERS" : "Global sourcing"}</span>
              <h2 id="supplier-heading">{locale === "ar" ? "وكالات حول العالم" : "Our suppliers"}</h2>
            </div>
            <div className="supplier-grid" dir={locale === "ar" ? "rtl" : "ltr"}>
              {suppliers.map((supplier) => (
                <article className="supplier-item" key={supplier.id}>
                  <div className="supplier-logo">
                    <Image
                      src={supplier.logo}
                      alt={supplier.name[locale]}
                      fill
                      sizes="(max-width: 600px) 35vw, (max-width: 1000px) 22vw, 160px"
                    />
                  </div>
                  <p>{supplier.country[locale]}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </PageFrame>
    </>
  );
}

function ContactDetails({
  locale,
  copy,
}: {
  locale: Locale;
  copy: PageStrings["contact"];
}) {
  return (
    <div className="contact-details">
      <section className="contact-detail-block">
        <Phone size={19} aria-hidden="true" />
        <div>
          <h2>{copy.phoneLabel}</h2>
          {siteConfig.phones.map((phone) => (
            <a key={phone.href} href={`tel:${phone.href}`}>{phone.display}</a>
          ))}
          <a className="button button-outline contact-whatsapp" href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">
            {copy.whatsappLabel}
          </a>
        </div>
      </section>
      <section className="contact-detail-block">
        <Mail size={19} aria-hidden="true" />
        <div>
          <h2>{copy.emailLabel}</h2>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </div>
      </section>
      <section className="contact-detail-block">
        <MapPin size={19} aria-hidden="true" />
        <div>
          <div className="contact-address-heading">
            <h2>{copy.addressLabel}</h2>
            <a href="https://maps.app.goo.gl/x6yigG8QXXJu8n3C6" target="_blank" rel="noopener noreferrer">
              {copy.mapButton}
            </a>
          </div>
          <p>{siteConfig.address[locale]}</p>
        </div>
      </section>
    </div>
  );
}

export function ContactPage({
  locale,
  landingStrings,
}: {
  locale: Locale;
  landingStrings: LandingStrings;
}) {
  const copy = pageStrings[locale].contact;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.faq.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <>
      <BreadcrumbData locale={locale} landingStrings={landingStrings} pageTitle={copy.title} pagePath="/contact/" />
      <JsonLd data={faqSchema} />
      <PageFrame locale={locale} landingStrings={landingStrings} eyebrow={copy.eyebrow} title={copy.title}>
        <p className="content-page-lead contact-page-lead">{copy.intro}</p>
        <div className="contact-layout">
          <ContactDetails locale={locale} copy={copy} />
          <section className="contact-form-panel" aria-labelledby="contact-form-heading">
            <h2 id="contact-form-heading">{copy.formTitle}</h2>
            <QuoteForm locale={locale} strings={landingStrings.quoteDialog} mode="contact" />
          </section>
        </div>
        <section className="faq-section" aria-labelledby="faq-heading">
          <h2 id="faq-heading">{copy.faqTitle}</h2>
          <FaqAccordion items={copy.faq} />
        </section>
      </PageFrame>
    </>
  );
}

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
