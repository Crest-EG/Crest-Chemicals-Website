import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { suppliers } from "../../../content/suppliers";
import type { LandingStrings } from "../../../content/strings/types";
import { pageStrings } from "../../../content/strings/pages";
import { localePath, type Locale } from "../../lib/routes";
import { AboutScrollImage } from "../about-scroll-image";
import { AnimatedContent } from "../animated-content";
import { BreadcrumbData, PageFrame } from "./page-frame";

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

