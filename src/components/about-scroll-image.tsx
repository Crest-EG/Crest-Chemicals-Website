"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";

type AboutScrollImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
};

export function AboutScrollImage({
  src,
  alt,
  width,
  height,
  className = "",
  priority = false,
}: AboutScrollImageProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start 82%", "end 18%"],
  });
  const easedProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    mass: 0.7,
  });
  const scale = useTransform(easedProgress, [0, 1], [1, 1.12]);

  return (
    <div ref={frameRef} className={`about-scroll-frame ${className}`}>
      <motion.div
        className="about-scroll-image"
        style={reduceMotion ? undefined : { scale }}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(max-width: 760px) calc(100vw - 44px), 46vw"
          preload={priority}
        />
      </motion.div>
    </div>
  );
}
