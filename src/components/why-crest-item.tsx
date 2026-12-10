"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState, type ReactNode } from "react";

export function WhyCrestItem({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  const reduceMotion = useReducedMotion();
  const [isInView, setIsInView] = useState(false);

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 38 }}
      animate={
        reduceMotion || isInView
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: -28 }
      }
      onViewportEnter={() => setIsInView(true)}
      onViewportLeave={() => setIsInView(false)}
      viewport={{ amount: 0.32, once: false }}
      transition={{ duration: reduceMotion ? 0 : 0.58, ease: [0.2, 0.75, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}
