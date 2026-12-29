"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import type { LandingStrings } from "../../content/strings/types";
import { localePath } from "../lib/routes";

export function LandingAbout({
  locale,
  copy,
}: {
  locale: "ar" | "en";
  copy: LandingStrings["about"];
}) {
  const isArabic = locale === "ar";
  const videoRef = useRef<HTMLVideoElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const scene = sceneRef.current;
    if (!video || !scene) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const syncPlayback = () => {
      if (visible && !preference.matches) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    }, { threshold: 0.1 });
    observer.observe(scene);
    preference.addEventListener("change", syncPlayback);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", syncPlayback);
      video.pause();
    };
  }, []);

  return (
    <section className="landing-about" id="about" aria-labelledby="about-title">
      <div className="landing-about-scene" ref={sceneRef}>
        <picture className="landing-about-poster">
          <img
            src="/images/crest-story/field-1920.webp"
            srcSet="/images/crest-story/field-480.webp 480w, /images/crest-story/field-800.webp 800w, /images/crest-story/field-1920.webp 1920w"
            sizes="100vw"
            width="1920"
            height="1080"
            alt=""
            loading="lazy"
            decoding="async"
          />
        </picture>
        <video
          ref={videoRef}
          className="landing-about-video"
          src="/images/crest-story/field-motion.mp4"
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          onPlaying={(event) => event.currentTarget.classList.add("is-playing")}
          onError={(event) => event.currentTarget.classList.remove("is-playing")}
        />
        <div className="landing-about-shade" aria-hidden="true" />
        <div className="landing-about-layout">
          <div className="landing-about-copy" dir={isArabic ? "rtl" : "ltr"}>
            <span className="landing-about-eyebrow">{copy.eyebrow}</span>
            <h2 id="about-title">{copy.title}</h2>
            <p>{isArabic
              ? "نوفر مستلزمات زراعية موثوقة، مع دعم فني قريب من أرضك."
              : "Trusted agricultural inputs, with technical support close to your field."}</p>
            <Link className="landing-about-link" href={localePath(locale, "/about/")}>
              {copy.link}
              <ArrowUpRight className="directional-arrow" size={19} aria-hidden="true" />
            </Link>
          </div>
          <div className="landing-about-panel" dir={isArabic ? "rtl" : "ltr"}>
            <span className="landing-about-panel-label">
              {isArabic ? "التوريد العالمي" : "Global sourcing"}
            </span>
            <div className="landing-about-stat">
              <span className="landing-about-number" dir="ltr">30+</span>
              <h3>{isArabic ? "شركة حول العالم" : "Companies worldwide"}</h3>
            </div>
            <svg className="landing-about-lines" viewBox="0 0 440 70" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 62 C105 60 170 42 250 25 S370 10 440 3" />
              <path d="M0 68 C105 68 170 62 250 52 S370 35 440 26" />
            </svg>
            <p className="landing-about-panel-text">
              {isArabic
                ? "ننتقي أفضل الخامات الزراعية من شركائنا حول العالم."
                : "We select quality agricultural inputs from partners worldwide."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
