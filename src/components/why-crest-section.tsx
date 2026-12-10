"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useRef, useState } from "react";

type ReasonCopy = {
  eyebrow: string;
  title: string;
  items: { number: string; title: string; text: string }[];
};

const pageImages = [
  { src: "/images/why-crest/product-availability.png", width: 520, height: 305, className: "why-image-wide" },
  { src: "/images/why-crest/local-price.png", width: 427, height: 760, className: "why-image-tall why-image-price" },
];

function WhyCrestScene({
  items,
  image,
  index,
  isStatic = false,
}: {
  items: ReasonCopy["items"];
  image: (typeof pageImages)[number];
  index: number;
  isStatic?: boolean;
}) {
  const reverse = index % 2 === 1;
  return (
    <motion.article
      className={`why-scene${reverse ? " why-scene-reversed" : ""}${isStatic ? " why-scene-static" : ""}`}
      initial={false}
      animate={{ opacity: 1 }}
      // Keep the frame steady while its text and image run their own exits.
      exit={isStatic ? undefined : { opacity: 1 }}
      transition={{ duration: isStatic ? 0 : 0.58, ease: "easeOut" }}
      aria-label={items.map((item) => item.title).join("; ")}
    >
      <div className={`why-visual ${image.className}`}>
        <AnimatePresence mode="wait" initial={false} propagate>
          <motion.div
            key={`why-image-${index}`}
            className="why-image-motion"
            initial={isStatic ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={isStatic ? undefined : { opacity: 0, scale: 0.98 }}
            transition={{ duration: isStatic ? 0 : 0.58, ease: [0.2, 0.75, 0.25, 1] }}
          >
            <Image
              src={image.src}
              alt=""
              width={image.width}
              height={image.height}
              sizes="(max-width: 760px) 82vw, 46vw"
              className="why-item-image"
              preload={index === 0}
            />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="why-scene-copy">
        <AnimatePresence mode="wait" initial={false} propagate>
          <motion.div
            key={`why-copy-${index}`}
            className="why-reason-list"
            initial={isStatic ? false : { opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            exit={isStatic ? undefined : { opacity: 0, y: -34 }}
            transition={{ duration: isStatic ? 0 : 0.48, ease: [0.2, 0.75, 0.25, 1] }}
          >
            {items.map((item) => (
              <section className="why-reason" key={item.title}>
                <p>
                  <strong>{item.title}:</strong> {item.text}
                </p>
              </section>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

function getActiveIndex(progress: number, count: number) {
  if (progress < 0.12) return -1;
  return Math.min(count - 1, Math.floor(((progress - 0.12) / 0.83) * count));
}

export function WhyCrestSection({ copy, intro }: { copy: ReasonCopy; intro: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const pages = [copy.items.slice(0, 3), copy.items.slice(3)].filter((items) => items.length > 0);
  const [activeIndex, setActiveIndex] = useState(() => getActiveIndex(scrollYProgress.get(), pages.length));
  const reduceMotion = useReducedMotion();

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setActiveIndex(getActiveIndex(progress, pages.length));
  });

  return (
    <section
      ref={sectionRef}
      className="why-section"
      id="why"
      aria-label={copy.eyebrow}
      style={{ height: `${160 + pages.length * 80}svh` }}
    >
      <div className="why-pin">
        <span className="eyebrow eyebrow-light why-kicker">{copy.eyebrow}</span>
        <div className={`why-content-stage${reduceMotion ? " why-content-stage-static" : ""}`}>
          {reduceMotion ? (
            <>
              <header className="why-intro why-intro-static">
                <h2 id="why-title">{copy.title}</h2>
                <p>{intro}</p>
              </header>
              {pages.map((items, index) => {
                const image = pageImages[index];
                return image ? (
                  <WhyCrestScene key={index} items={items} image={image} index={index} isStatic />
                ) : null;
              })}
            </>
          ) : (
            <AnimatePresence mode="wait" initial={false}>
              {activeIndex < 0 ? (
                <motion.header
                  key="why-intro"
                  className="why-intro"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.32, ease: "easeOut" }}
                >
                  <h2 id="why-title">{copy.title}</h2>
                  <p>{intro}</p>
                </motion.header>
              ) : (() => {
                const items = pages[activeIndex];
                const image = pageImages[activeIndex];
                return items && image ? (
                  <WhyCrestScene key={`why-scene-${activeIndex}`} items={items} image={image} index={activeIndex} />
                ) : null;
              })()}
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}
