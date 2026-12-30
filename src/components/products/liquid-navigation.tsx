"use client";

import { createContext, useCallback, useContext, useLayoutEffect, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { captureProductScene } from "./liquid-scene";
import { createLiquidRenderer } from "./liquid-renderer";
import "./liquid-navigation.css";

type Direction = "left" | "right";
type Navigate = (href: string, direction: Direction, pointerY: number) => void;
const NavigationContext = createContext<Navigate | null>(null);
const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

async function revealWithoutWebGL(preview: HTMLCanvasElement, direction: Direction) {
  if (!preview.animate) return;
  const frames = direction === "right"
    ? [
      { clipPath: "polygon(0 0, 100% 0, 100% 50%, 100% 100%, 0 100%)" },
      { clipPath: "polygon(0 0, 48% 0, 42% 50%, 48% 100%, 0 100%)", offset: 0.5 },
      { clipPath: "polygon(0 0, 0 0, 0 50%, 0 100%, 0 100%)" },
    ]
    : [
      { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 50%)" },
      { clipPath: "polygon(52% 0, 100% 0, 100% 100%, 52% 100%, 58% 50%)", offset: 0.5 },
      { clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%, 100% 50%)" },
    ];
  await preview.animate(frames, { duration: 520, easing: "cubic-bezier(.4, 0, .2, 1)" }).finished;
}

export function LiquidNavigationProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const layer = useRef<HTMLCanvasElement>(null);
  const hold = useRef<HTMLCanvasElement>(null);
  const pending = useRef<{ path: string; resolve: () => void } | null>(null);
  const transitioning = useRef(false);

  useLayoutEffect(() => {
    if (pending.current && pathname.replace(/\/+$/, "") === pending.current.path) {
      pending.current.resolve();
      pending.current = null;
    }
  }, [pathname]);

  const navigate = useCallback<Navigate>((href, direction, pointerY) => {
    if (transitioning.current) return;
    const canvas = layer.current;
    const preview = hold.current;
    if (!canvas || !preview || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      router.push(href);
      return;
    }
    transitioning.current = true;
    void (async () => {
      let navigated = false;
      let renderer: ReturnType<typeof createLiquidRenderer> = null;
      try {
        const oldScene = await captureProductScene();
        if (!oldScene) return;
        preview.width = oldScene.width;
        preview.height = oldScene.height;
        const context = preview.getContext("2d");
        if (!context) return;
        context.drawImage(oldScene, 0, 0);
        preview.style.visibility = "visible";
        await frame();
        const arrived = new Promise<boolean>((resolve) => {
          const timeout = window.setTimeout(() => {
            pending.current = null;
            resolve(false);
          }, 4000);
          pending.current = {
            path: href.replace(/\/+$/, ""),
            resolve: () => { window.clearTimeout(timeout); resolve(true); },
          };
        });
        router.push(href, { scroll: false });
        navigated = true;
        if (!(await arrived)) return;
        await frame();
        const image = document.querySelector<HTMLImageElement>(".product-detail-image img");
        if (image) {
          await Promise.race([
            image.decode().catch(() => {}),
            new Promise<void>((resolve) => window.setTimeout(resolve, 500)),
          ]);
        }
        await frame();
        const newScene = await captureProductScene();
        if (!newScene || newScene.width !== oldScene.width || newScene.height !== oldScene.height) {
          await revealWithoutWebGL(preview, direction);
          return;
        }
        canvas.width = newScene.width;
        canvas.height = newScene.height;
        try {
          renderer = createLiquidRenderer(canvas, oldScene, newScene, direction, pointerY);
        } catch {
          renderer = null;
        }
        if (!renderer) {
          await revealWithoutWebGL(preview, direction);
          return;
        }
        renderer.draw(0);
        canvas.style.visibility = "visible";
        preview.style.visibility = "hidden";
        await new Promise<void>((resolve) => {
          let start: number | undefined;
          const tick = (now: number) => {
            start ??= now;
            const t = Math.min(1, (now - start) / 650);
            renderer?.draw(t * t * (3 - 2 * t), 1.8 * Math.sin(Math.PI * t));
            if (t < 1) requestAnimationFrame(tick);
            else resolve();
          };
          requestAnimationFrame(tick);
        });
      } catch {
        // Navigation remains available if capture or WebGL is unavailable.
      } finally {
        canvas.style.visibility = "hidden";
        preview.style.visibility = "hidden";
        renderer?.dispose();
        pending.current = null;
        transitioning.current = false;
        if (!navigated) router.push(href);
      }
    })();
  }, [router]);

  return (
    <NavigationContext.Provider value={navigate}>
      {children}
      <canvas ref={hold} className="product-liquid-layer" aria-hidden="true" />
      <canvas ref={layer} className="product-liquid-layer" aria-hidden="true" />
    </NavigationContext.Provider>
  );
}

export function LiquidProductLink({
  href, direction, className, label, children,
}: {
  href: string;
  direction: Direction;
  className: string;
  label: string;
  children: ReactNode;
}) {
  const navigate = useContext(NavigationContext);
  return (
    <Link
      href={href}
      className={className}
      aria-label={label}
      prefetch
      onClick={(event) => {
        if (!navigate || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        navigate(href, direction, event.detail ? Math.max(0, Math.min(1, event.clientY / window.innerHeight)) : 0.5);
      }}
    >
      {children}
    </Link>
  );
}
