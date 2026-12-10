"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import type { ReactNode } from "react";
import { useRef } from "react";

export function HeroStoryBackground({ children }: { children: ReactNode }) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start start", "end end"],
  });
  const exitProgress = useTransform(scrollYProgress, [0, 0.88, 1], [0, 0, 1]);
  const easedExit = useSpring(exitProgress, { stiffness: 45, damping: 32, mass: 1.4 });
  const imageScale = useTransform(easedExit, [0, 1], [1, 1.07]);

  return (
    <div className="hero-story" ref={sceneRef}>
      <motion.div
        className="hero-image-layer"
        aria-hidden="true"
        style={reduceMotion ? undefined : { scale: imageScale }}
      >
        <Image
          className="hero-image"
          src="/images/era-residence.webp"
          alt=""
          fill
          preload
          sizes="100vw"
        />
      </motion.div>
      <div className="hero-shade" aria-hidden="true" />
      {children}
    </div>
  );
}
