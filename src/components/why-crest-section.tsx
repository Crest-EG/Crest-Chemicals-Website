"use client";

import Image from "next/image";
import { ArrowDown } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef, useState } from "react";

type ReasonCopy = {
  eyebrow: string;
  title: string;
  items: { number: string; title: string; text: string }[];
};

const reasonImages = [
  { src: "/images/why-crest/technical-support-in-the-field.webp", width: 1152, height: 864 },
  { src: "/images/why-crest/flexible-payment.webp", width: 1152, height: 864 },
  { src: "/images/why-crest/product-availability.webp", width: 1152, height: 864 },
  { src: "/images/why-crest/agency-location.webp", width: 1024, height: 1024 },
  { src: "/images/why-crest/local-price.webp", width: 864, height: 1152 },
];

function getStoryIndex(progress: number, count: number) {
  const storyProgress = Math.max(0, Math.min(0.999, (progress - 0.18) / 0.7));
  return Math.min(count - 1, Math.floor(storyProgress * count));
}

export function WhyCrestSection({
  copy,
  intro,
}: {
  copy: ReasonCopy;
  intro: string;
}) {
  const storyRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ["start start", "end end"],
  });
  const items = copy.items;
  const initialProgress = scrollYProgress.get();
  const [activeIndex, setActiveIndex] = useState(() => getStoryIndex(initialProgress, items.length));
  const [storyStarted, setStoryStarted] = useState(initialProgress >= 0.18);
  const reduceMotion = useReducedMotion();
  const activeItem = items[activeIndex];
  const introOpacity = useTransform(scrollYProgress, [0, 0.06, 0.2], [1, 1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.2], [0, -64]);
  const mediaOpacity = useTransform(scrollYProgress, [0.16, 0.23], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const nextIndex = getStoryIndex(value, items.length);
    const nextStoryStarted = value >= 0.18;

    setActiveIndex((current) => current === nextIndex ? current : nextIndex);
    setStoryStarted((current) => current === nextStoryStarted ? current : nextStoryStarted);
  });

  return (
    <>
      <section
        ref={storyRef}
        className="why-story-track"
        id="why"
        aria-label={copy.eyebrow}
        style={{ height: `${reduceMotion ? 100 : 380}svh` }}
      >
        <div className="why-story-scene">
          <motion.span
            className="eyebrow eyebrow-light why-story-kicker"
            aria-hidden="true"
            style={reduceMotion ? undefined : { opacity: mediaOpacity }}
          >
            {copy.eyebrow}
          </motion.span>
          <div className="why-story-intro-wrap">
            <motion.div
              className="why-story-intro"
              style={reduceMotion ? undefined : { opacity: introOpacity, y: introY }}
            >
              <span className="eyebrow eyebrow-light why-intro-kicker">{copy.eyebrow}</span>
              <h2>{copy.title}</h2>
              <p>{intro}</p>
              <span className="why-scroll-cue" aria-hidden="true">
                <ArrowDown size={17} strokeWidth={1.7} />
              </span>
            </motion.div>
          </div>
          <div className="why-story-layout">
            <div className="why-story-copy">
              {!reduceMotion && (
                <div className="why-active-copy" aria-live="polite" aria-atomic="true">
                  <AnimatePresence mode="wait" initial={false}>
                    {storyStarted && activeItem && (
                      <motion.div
                        key={activeItem.title}
                        initial={{ opacity: 0, y: 28 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -28 }}
                        transition={{ duration: 0.42, ease: [0.2, 0.75, 0.25, 1] }}
                      >
                        <span className="why-active-label">{copy.eyebrow}</span>
                        <h3>{activeItem.title}</h3>
                        <p>{activeItem.text}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>

            <motion.div
              className="why-story-media-column"
              style={reduceMotion ? undefined : { opacity: mediaOpacity }}
            >
              <figure className="why-story-visual">
                {reasonImages.map((image, index) => (
                  <motion.div
                    key={image.src}
                    className="why-story-image-motion"
                    initial={false}
                    animate={index === activeIndex
                      ? { opacity: 1, x: 0, y: 0, scale: 1 }
                      : { opacity: 0, x: index > activeIndex ? 24 : -24, y: 12, scale: 0.96 }}
                    transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.2, 0.75, 0.25, 1] }}
                  >
                    <Image
                      {...image}
                      alt=""
                      sizes="(max-width: 760px) 88vw, 45vw"
                      className="why-story-image"
                    />
                  </motion.div>
                ))}
              </figure>
            </motion.div>

            <div className="why-static-reasons">
              {items.map((item, index) => (
                <div className="why-static-reason" key={item.title}>
                  {reasonImages[index] && (
                    <Image {...reasonImages[index]} alt="" sizes="(max-width: 760px) 88vw, 35vw" />
                  )}
                  <p><strong>{item.title}.</strong> {item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
