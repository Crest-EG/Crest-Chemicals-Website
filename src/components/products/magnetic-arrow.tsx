"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef } from "react";

export function MagneticArrow({ direction }: { direction: "left" | "right" }) {
  const anchor = useRef<HTMLSpanElement>(null);
  const moving = useRef<HTMLSpanElement>(null);
  const Arrow = direction === "left" ? ChevronLeft : ChevronRight;

  useEffect(() => {
    const wrapper = anchor.current;
    const inner = moving.current;
    if (!wrapper || !inner) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let x = 0, y = 0, vx = 0, vy = 0;
    let targetX = 0, targetY = 0;
    let frame = 0, last = 0;

    function animate(now: number) {
      frame = 0;
      const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
      last = now;
      const steps = Math.ceil(dt * 120);
      const step = dt / steps;
      for (let i = 0; i < steps; i++) {
        vx += (170 * (targetX - x) - 20 * vx) * step;
        vy += (170 * (targetY - y) - 20 * vy) * step;
        x += vx * step;
        y += vy * step;
      }
      if (Math.abs(targetX - x) + Math.abs(targetY - y) + Math.abs(vx) + Math.abs(vy) < 0.08) {
        x = targetX; y = targetY; vx = 0; vy = 0; last = 0;
      } else {
        frame = requestAnimationFrame(animate);
      }
      inner!.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    }

    function wake() {
      if (!frame) frame = requestAnimationFrame(animate);
    }

    function release() {
      targetX = 0; targetY = 0;
      wake();
    }

    function move(event: PointerEvent) {
      if (event.pointerType === "touch" || !finePointer.matches || reducedMotion.matches) {
        release();
        return;
      }
      const rect = wrapper!.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const outside = Math.hypot(Math.max(0, Math.abs(dx) - rect.width / 2), Math.max(0, Math.abs(dy) - rect.height / 2));
      if (outside >= 100) {
        if (targetX !== 0 || targetY !== 0) release();
        return;
      }
      const t = Math.min(1, Math.max(0, (outside - 50) / 50));
      const pull = 1 - t * t * (3 - 2 * t);
      let nextX = dx / 4 * pull;
      let nextY = dy / 4 * pull;
      const distance = Math.hypot(nextX, nextY);
      if (distance > 14) {
        nextX *= 14 / distance;
        nextY *= 14 / distance;
      }
      targetX = nextX; targetY = nextY;
      wake();
    }

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
    window.addEventListener("blur", release);
    reducedMotion.addEventListener("change", release);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", release);
      window.removeEventListener("blur", release);
      reducedMotion.removeEventListener("change", release);
    };
  }, []);

  return (
    <span ref={anchor} className="product-magnet-anchor" aria-hidden="true">
      <span ref={moving} className="product-magnet-moving">
        <Arrow size={42} strokeWidth={2.5} />
      </span>
    </span>
  );
}
