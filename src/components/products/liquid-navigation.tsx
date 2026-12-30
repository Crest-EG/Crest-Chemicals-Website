"use client";

import { createContext, useCallback, useContext, useLayoutEffect, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { holdProductPage, revealProductPage } from "./liquid-dom";
import { captureProductScene } from "./liquid-scene";
import "./liquid-navigation.css";

type Direction = "left" | "right";
type Navigate = (href: string, direction: Direction, pointerY: number) => void;
const NavigationContext = createContext<Navigate | null>(null);
const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

function waitForProduct(id: string): Promise<HTMLElement | null> {
  const find = () => {
    const main = document.querySelector<HTMLElement>("main#main-content.product-detail-page");
    return main?.dataset.productId === id ? main : null;
  };
  const current = find();
  if (current) return Promise.resolve(current);
  return new Promise<HTMLElement | null>((resolve) => {
    const observer = new MutationObserver(() => {
      const main = find();
      if (main) {
        observer.disconnect();
        window.clearTimeout(timeout);
        resolve(main);
      }
    });
    const timeout = window.setTimeout(() => {
      observer.disconnect();
      resolve(null);
    }, 4000);
    observer.observe(document.body, {
      childList: true, subtree: true, attributes: true, attributeFilter: ["data-product-id"],
    });
  });
}

export function LiquidNavigationProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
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
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      router.push(href);
      return;
    }
    transitioning.current = true;
    void (async () => {
      let navigated = false;
      let held: Awaited<ReturnType<typeof holdProductPage>> = null;
      try {
        const oldScene = await captureProductScene();
        held = await holdProductPage();
        if (!held) return;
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
        const parts = new URL(href, window.location.href).pathname.split("/").filter(Boolean);
        const productId = parts[parts.length - 1];
        const main = await waitForProduct(productId);
        if (!main) return;
        await frame();
        const image = main.querySelector<HTMLImageElement>(".product-detail-image img");
        if (image) {
          const ready = await Promise.race([
            image.decode().then(() => true, () => false),
            new Promise<boolean>((resolve) => window.setTimeout(() => resolve(false), 2000)),
          ]);
          if (!ready) return;
        }
        await frame();
        await revealProductPage(direction, pointerY, oldScene, main);
      } catch {
        // The destination remains available if the animation cannot run.
      } finally {
        held?.remove();
        pending.current = null;
        transitioning.current = false;
        if (!navigated) router.push(href);
      }
    })();
  }, [router]);

  return (
    <NavigationContext.Provider value={navigate}>
      {children}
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
