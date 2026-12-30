"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { siteConfig } from "../../site.config";

export function LandingCta({ locale }: { locale: "ar" | "en" }) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const frameScale = useTransform(scrollYProgress, [0, 0.9], [0.86, 1]);
  const frameRadius = useTransform(scrollYProgress, [0, 0.9], [42, 0]);
  const imageScale = useTransform(scrollYProgress, [0, 0.9], [1, 1.18]);
  const isArabic = locale === "ar";
  const message = isArabic
    ? "مرحبًا، أود الاستفسار عن منتجات كرست."
    : "Hello, I would like to enquire about Crest products.";

  return (
    <section
      className={`landing-cta${reduceMotion ? " landing-cta-reduced-motion" : ""}`}
      ref={sectionRef}
      aria-labelledby="landing-cta-title"
      dir={isArabic ? "rtl" : "ltr"}
    >
      <motion.div
        className="landing-cta-frame"
        style={reduceMotion ? undefined : { scale: frameScale, borderRadius: frameRadius }}
      >
        <motion.div
          className="landing-cta-image-wrap"
          aria-hidden="true"
          style={reduceMotion ? undefined : { scale: imageScale }}
        >
          <Image src="/images/cta.webp" alt="" fill sizes="(max-width: 700px) 100vw, 92vw" />
        </motion.div>
        <div className="landing-cta-shade" aria-hidden="true" />
        <div className="landing-cta-content">
          <span className="eyebrow eyebrow-light">
            {isArabic ? "كرست للكيماويات" : "Crest Chemicals"}
          </span>
          <h2 id="landing-cta-title">
            {isArabic ? "خلّينا نبدأ" : "Let’s grow together"}
          </h2>
          <p>
            {isArabic
              ? "فريقنا جاهز يساعدك تختار الحل المناسب لمزرعتك."
              : "Our team is ready to help you find the right solution for your farm."}
          </p>
          <a
            className="landing-cta-whatsapp"
            href={`${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noreferrer"
          >
            <span>{isArabic ? "كلمنا على واتساب" : "Call us on WhatsApp"}</span>
            <ArrowUpRight className="directional-arrow" size={18} aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
