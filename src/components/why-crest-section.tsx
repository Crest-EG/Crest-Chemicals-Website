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
  { src: "/images/why-crest/technical-support-in-the-field.png", width: 507, height: 760 },
  { src: "/images/why-crest/flexible-payment.png", width: 450, height: 450 },
  { src: "/images/why-crest/product-availability.png", width: 520, height: 305 },
  { src: "/images/why-crest/agency-location.jpg", width: 675, height: 1200 },
  { src: "/images/why-crest/local-price.png", width: 427, height: 760 },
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
  const [revealedCount, setRevealedCount] = useState(() => initialProgress < 0.18
    ? 0
    : Math.min(items.length, Math.floor(((initialProgress - 0.18) / 0.7) * items.length) + 1));
  const [storyStarted, setStoryStarted] = useState(initialProgress >= 0.18);
  const reduceMotion = useReducedMotion();
  const activeItem = items[activeIndex];
  const activeImage = reasonImages[activeIndex] ?? reasonImages[0];
  const introOpacity = useTransform(scrollYProgress, [0, 0.06, 0.2], [1, 1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.2], [0, -64]);
  const visualOpacity = useTransform(scrollYProgress, [0.84, 1], [1, 0.55]);
  const visualScale = useTransform(scrollYProgress, [0.84, 1], [1, 1.055]);
  const connectorProgress = useTransform(scrollYProgress, [0.18, 0.88], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const nextIndex = getStoryIndex(value, items.length);
    const nextRevealedCount = value < 0.18
      ? 0
      : Math.min(items.length, Math.floor(((value - 0.18) / 0.7) * items.length) + 1);
    const nextStoryStarted = value >= 0.18;

    setActiveIndex((current) => current === nextIndex ? current : nextIndex);
    setRevealedCount((current) => current === nextRevealedCount ? current : nextRevealedCount);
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
          <span className="eyebrow eyebrow-light why-story-kicker">{copy.eyebrow}</span>
          <div className="why-story-layout">
            <div className="why-story-copy">
              <motion.div
                className="why-story-intro"
                style={reduceMotion ? undefined : { opacity: introOpacity, y: introY }}
              >
                <h2>{copy.title}</h2>
                <p>{intro}</p>
                <span className="why-scroll-cue" aria-hidden="true">
                  <ArrowDown size={17} strokeWidth={1.7} />
                </span>
              </motion.div>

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

            <div className="why-story-media-column">
              <motion.figure
                className="why-story-visual"
                style={reduceMotion ? undefined : { opacity: visualOpacity, scale: visualScale }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeImage.src}
                    className="why-story-image-motion"
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduceMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.48, ease: [0.2, 0.75, 0.25, 1] }}
                  >
                    <Image
                      src={activeImage.src}
                      width={activeImage.width}
                      height={activeImage.height}
                      alt={activeItem?.title ?? copy.eyebrow}
                      sizes="(max-width: 760px) 88vw, 52vw"
                      className="why-story-image"
                      preload={activeIndex === 0}
                    />
                  </motion.div>
                </AnimatePresence>
                {!reduceMotion && items.length > 1 && (
                  <svg className="why-story-connectors" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                    <motion.path
                      d="M12 30 C25 24 27 49 41 43 S58 26 67 46 S79 73 91 67"
                      pathLength={1}
                      style={{ pathLength: connectorProgress }}
                    />
                  </svg>
                )}
                {!reduceMotion && (
                  <div className="why-story-points" aria-hidden="true">
                    {items.map((item, index) => (
                      <motion.span
                        key={item.title}
                        className={`why-story-point why-story-point-${index + 1}${index < revealedCount ? " is-revealed" : ""}${index === activeIndex && storyStarted ? " is-active" : ""}`}
                        initial={false}
                        animate={index < revealedCount ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      >
                        <i />
                        <span>{item.title}</span>
                      </motion.span>
                    ))}
                  </div>
                )}
              </motion.figure>
            </div>

            <div className="why-static-reasons">
              {items.map((item) => (
                <p key={item.title}>
                  <strong>{item.title}.</strong> {item.text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
