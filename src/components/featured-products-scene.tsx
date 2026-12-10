"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useRef } from "react";
import { ProductPackshot } from "./products/product-packshot";

type Item = { id: string; name: string; href: string; image: string };

const drift = [
  [-4, -3], [4, -4], [4, -2], [-4, 3], [4, 3], [-3, 4], [-3, 0],
];

function FloatingProduct({ item, index, progress, reduceMotion }: {
  item: Item; index: number; progress: MotionValue<number>; reduceMotion: boolean;
}) {
  const [dx, dy] = drift[index % drift.length];
  const x = useTransform(progress, [0, 1], [0, dx]);
  const y = useTransform(progress, [0, 1], [0, dy]);

  return (
    <motion.article className={`product-orbit-card product-orbit-card-${index + 1}`} style={reduceMotion ? undefined : { x, y }}>
      <Link className="product-orbit-link" href={item.href}>
        <span className="product-orbit-image"><ProductPackshot src={item.image} name={item.name} sizes="(max-width: 680px) 44vw, 240px" /></span>
        <span className="product-orbit-caption">{item.name}</span>
      </Link>
    </motion.article>
  );
}

export function FeaturedProductsScene({ items, title, eyebrow, linkLabel, linkHref, locale }: {
  items: Item[]; title: string; eyebrow: string; linkLabel: string; linkHref: string; locale: "ar" | "en";
}) {
  const sceneRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sceneRef, offset: ["start start", "end end"] });
  const softened = useSpring(scrollYProgress, { stiffness: 54, damping: 28, mass: 0.8 });
  const spread = useTransform(softened, [0, 1], [0, 1]);
  const isArabic = locale === "ar";

  return (
    <section className="featured-section featured-scene" id="products" aria-labelledby="featured-title" ref={sceneRef}>
      <div className="featured-scene-sticky">
        <div className="featured-scene-inner page-gutter">
          <div className="featured-scene-heading">
            <span className="eyebrow">{eyebrow}</span>
            <h2 id="featured-title">{title}</h2>
            <span className="featured-scene-rule" aria-hidden="true" />
            <Link className="text-link desktop-only-link" href={linkHref}>
              {linkLabel}<span aria-hidden="true">{isArabic ? "↖" : "↗"}</span>
            </Link>
          </div>
          <div className="featured-orbit" aria-label={title}>
            {items.map((item, index) => <FloatingProduct key={item.id} item={item} index={index} progress={spread} reduceMotion={Boolean(reduceMotion)} />)}
          </div>
          <Link className="text-link mobile-only-link" href={linkHref}>{linkLabel}<span aria-hidden="true">{isArabic ? "↖" : "↗"}</span></Link>
        </div>
      </div>
    </section>
  );
}
