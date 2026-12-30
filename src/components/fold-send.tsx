"use client";

import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { motion, useReducedMotion } from "motion/react";
import "./fold-send.css";

export type FoldSendHandle = { play: () => void; isBusy: () => boolean };

type Props = {
  ref: Ref<FoldSendHandle>;
  label: string;
  successLabel: string;
  value: "whatsapp" | "email";
};

const folds = [
  [
    "M4 12 Q2 11 4 10.4 L26 3.8 Q29 3 28 6 L21 28 Q20.4 30 19.3 28 L14 18 Q13.8 17.5 13.2 17.2 Z",
    "M4 11 Q2 10 4 10 L28 9 Q30 9 28 11 L9 23 Q7 24 8 22 L12 16 Q12.5 15 11 14.5 Z",
    "M4 9 Q2 7 5 7.4 L29 11 Q31 11.4 29 13 L9 27 Q7 28 8 26 L11 16 Q11.2 15.4 10.5 15 Z",
  ],
  ["M14 18 L27.5 4.5", "M12 15 L28 10", "M11 15.5 L29 12"],
  ["M14 18 L14 18 L14 18", "M12 15 L9 22 L15 18", "M11 15.5 L16 22 L17 14.5"],
];

export function FoldSend({ ref, label, successLabel, value }: Props) {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState<"ready" | "fold" | "fly" | "done">("ready");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const busy = useRef(false);

  useEffect(() => () => {
    timers.current.forEach(clearTimeout);
  }, []);

  useImperativeHandle(ref, () => ({
    isBusy: () => busy.current,
    play() {
      if (busy.current) return;
      busy.current = true;
      setStage("fold");
      const fold = reduce ? 0 : 480;
      const flight = reduce ? 0 : 570;
      timers.current.push(setTimeout(() => setStage("fly"), fold));
      timers.current.push(setTimeout(() => setStage("done"), fold + flight));
      timers.current.push(setTimeout(() => {
        setStage("ready");
        busy.current = false;
        timers.current = [];
      }, fold + flight + 1700));
    },
  }), [reduce]);

  const pending = stage === "fold" || stage === "fly";
  const done = stage === "done";
  const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

  return (
    <motion.button
      type="submit"
      name="channel"
      value={value}
      className={`fold-send fold-send--${value}`}
      aria-label={done ? successLabel : label}
      aria-busy={pending}
      aria-disabled={stage !== "ready"}
      whileTap={reduce || stage !== "ready" ? undefined : { scale: 0.97 }}
    >
      <motion.span
        aria-hidden="true"
        className="fold-send__surface"
        initial={false}
        animate={{ width: pending ? 50 : done ? 110 : "100%", borderRadius: pending ? 25 : 15 }}
        transition={{ duration: reduce ? 0 : 0.3, ease }}
      />
      <span className="fold-send__row" aria-hidden="true">
        <span className="fold-send__tile">
          {done ? (
            <motion.svg viewBox="0 0 32 32" className="fold-send__paper" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <motion.path d="M5.5 16 L12.5 23 L26.5 9" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.25 }} />
            </motion.svg>
          ) : (
            <>
              {stage === "fly" && !reduce && (
                <svg className="fold-send__trail" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeLinecap="round">
                  {[0, 1].map(i => (
                    <motion.path key={i} d={i ? "M2 23 Q45 22 103 -42" : "M-6 17 Q55 14 148 -114"}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: [0, 0.2, 0], pathOffset: [0, 0.25, 1], opacity: [0, 0.5, 0] }}
                      transition={{ duration: 0.57 }} strokeWidth={i ? 1.5 : 2} />
                  ))}
                </svg>
              )}
              <motion.span className="fold-send__plane" initial={false}
                animate={stage === "fly" && !reduce
                  ? { x: [0, -6, 12, 40, 90], y: [0, 2, -5, -38, -95], rotate: [0, 6, -6, -23, -43], opacity: [1, 1, 1, 0.92, 0], scale: [1, 0.94, 1.1, 0.94, 0.55] }
                  : { x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }}
                transition={{ duration: reduce ? 0 : stage === "fly" ? 0.57 : 0.15 }}>
                <motion.svg viewBox="0 0 32 32" className="fold-send__paper" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.15"
                  animate={stage === "fold" && !reduce ? { scale: [1, 0.86, 1], rotate: [0, -16, 0], rotateX: [0, 58, -10, 0] } : { scale: 1, rotate: 0, rotateX: 0 }}
                  transition={{ duration: reduce ? 0 : 0.48 }}>
                  {folds.map(([start, mid, end], i) => (
                    <motion.path key={i} initial={false} fill="currentColor" fillOpacity={i === 2 ? 0.29 : 0}
                      strokeWidth={i === 2 ? 1.45 : 2.15}
                      animate={{ d: stage === "fold" && !reduce ? [start, mid, end] : pending ? end : start, opacity: i === 2 ? (pending ? 0.85 : 0) : 1 }}
                      transition={{ duration: stage === "fold" && !reduce ? 0.48 : 0 }} />
                  ))}
                </motion.svg>
              </motion.span>
            </>
          )}
        </span>
        <motion.span className="fold-send__label" initial={false}
          animate={{ width: pending ? 0 : "auto", opacity: pending ? 0 : 1 }}
          transition={{ duration: reduce ? 0 : 0.22 }}>
          {done ? successLabel : label}
        </motion.span>
      </span>
      <span className="fold-send__sr" role="status">{done ? successLabel : ""}</span>
    </motion.button>
  );
}
