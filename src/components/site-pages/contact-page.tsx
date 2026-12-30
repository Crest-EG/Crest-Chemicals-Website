import { Mail, MapPin, Phone } from "lucide-react";
import type { LandingStrings } from "../../../content/strings/types";
import { pageStrings } from "../../../content/strings/pages";
import { siteConfig } from "../../../site.config";
import type { Locale } from "../../lib/routes";
import { QuoteForm } from "../quote-form";
import { JsonLd } from "../structured-data";
import { FaqAccordion } from "../faq-accordion";
import { BreadcrumbData, PageFrame } from "./page-frame";

type PageStrings = (typeof pageStrings)[Locale];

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
          <section id="quote-form" className="contact-form-panel" aria-labelledby="contact-form-heading">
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

