"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { useRef } from "react";

export function HeroStoryBackground({
  hero,
  actions,
  actionsLabel,
  imageAlt,
}: {
  hero: ReactNode;
  actions: ReactNode;
  actionsLabel: string;
  imageAlt: string;
}) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start start", "end end"],
  });
  const { scrollYProgress: exitProgress } = useScroll({
    target: sceneRef,
    offset: ["end end", "end 35%"],
  });

  const borderOpacity = useTransform(exitProgress, [0, 0.65, 1], [0, 0.55, 0.85]);

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0vh", "-7vh"]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0vh", "-110vh"]);
  const titleOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <div className="hero-story" ref={sceneRef}>
      <motion.div
        className="hero-story-frame"
        style={reduceMotion ? undefined : { "--hero-exit": exitProgress } as CSSProperties}
      >
        <motion.div
          className="hero-image-layer"
          aria-hidden="true"
          style={reduceMotion ? undefined : { scale: imageScale, y: imageY }}
        >
          <Image className="hero-image" src="/images/hero.webp" alt={imageAlt} fill preload sizes="100vw" />
        </motion.div>
        <div className="hero-shade" aria-hidden="true" />

        <motion.section
          className="hero-section"
          aria-labelledby="hero-title"
          style={reduceMotion ? undefined : { y: titleY, opacity: titleOpacity }}
        >
          {hero}
        </motion.section>

        <section className="hero-actions-section" aria-label={actionsLabel}>
          {actions}
        </section>
        {!reduceMotion && (
          <motion.div
            className="hero-exit-border"
            aria-hidden="true"
            style={{ opacity: borderOpacity }}
          />
        )}
      </motion.div>
    </div>
  );
}
