"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const wordVariants = {
  initial: {},
  animate: { transition: { staggerChildren: 0.025 } },
  exit: { transition: { staggerChildren: 0.018, staggerDirection: -1 } },
};

const letterVariants = {
  initial: { y: "110%", opacity: 0 },
  animate: {
    y: "0%",
    opacity: 1,
    transition: { type: "spring" as const, stiffness: 360, damping: 27 },
  },
  exit: {
    y: "-110%",
    opacity: 0,
    transition: { duration: 0.2, ease: [0.2, 0.75, 0.25, 1] as const },
  },
};

const arabicWordVariants = {
  initial: { y: "110%", opacity: 0 },
  animate: { y: "0%", opacity: 1, transition: { type: "spring" as const, stiffness: 300, damping: 28 } },
  exit: { y: "-110%", opacity: 0, transition: { duration: 0.22, ease: [0.2, 0.75, 0.25, 1] as const } },
};

export function WordRoll({ words, direction = "ltr" }: { words: string[]; direction?: "rtl" | "ltr" }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const longestWord = words.reduce((longest, word) => (word.length > longest.length ? word : longest), "");

  useEffect(() => {
    if (reduceMotion || words.length < 2) return;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % words.length);
    }, 3400);

    return () => window.clearInterval(timer);
  }, [reduceMotion, words.length]);

  if (!words.length) return null;
  const activeWord = words[activeIndex] ?? words[0] ?? "";

  return (
    <span className="word-roll" aria-hidden="true">
      <span className="word-roll-measure">{longestWord}</span>
      <AnimatePresence initial={!reduceMotion}>
        <motion.span
          className={`word-roll-active ${direction}`}
          key={activeWord}
          variants={direction === "rtl" ? arabicWordVariants : wordVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          aria-hidden="true"
        >
          {direction === "rtl"
            ? activeWord
            : [...activeWord].map((letter, index) => (
                <motion.span className="word-roll-letter" key={`${letter}-${index}`} variants={letterVariants}>
                  {letter}
                </motion.span>
              ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
