"use client";

import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { holdProductPage, revealProductPage } from "./liquid-dom";
import { captureProductScene } from "./liquid-scene";
import "./liquid-navigation.css";

type Direction = "left" | "right";
type Navigate = (href: string, direction: Direction, pointerY: number) => void;
const NavigationContext = createContext<Navigate | null>(null);
const warmedImages = new Map<string, HTMLImageElement>();

function warmImage(src: string) {
  if (warmedImages.has(src)) return;
  const image = new Image();
  image.decoding = "async";
  image.src = src;
  warmedImages.set(src, image);
  if (warmedImages.size > 8) warmedImages.delete(warmedImages.keys().next().value!);
  void image.decode().catch(() => {
    if (warmedImages.get(src) === image) warmedImages.delete(src);
  });
}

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
    }, 2500);
    observer.observe(document.body, {
      childList: true, subtree: true, attributes: true, attributeFilter: ["data-product-id"],
    });
  });
}

export function LiquidNavigationProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const transitioning = useRef(false);

  const navigate = useCallback<Navigate>((href, direction, pointerY) => {
    if (transitioning.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      router.push(href);
      return;
    }
    transitioning.current = true;
    void (async () => {
      let held: Awaited<ReturnType<typeof holdProductPage>> = null;
      let pushed = false;
      const loading: { element: HTMLDivElement | null } = { element: null };
      let loadingTimer: number | undefined;
      const startingPath = window.location.pathname.replace(/\/+$/, "");
      try {
        const oldScene = captureProductScene();
        held = await holdProductPage();
        const parts = new URL(href, window.location.href).pathname.split("/").filter(Boolean);
        const productId = parts[parts.length - 1];
        router.push(href, { scroll: false });
        pushed = true;
        loadingTimer = window.setTimeout(() => {
          loading.element = document.createElement("div");
          loading.element.className = "product-liquid-loading";
          loading.element.setAttribute("aria-hidden", "true");
          document.body.append(loading.element);
        }, 250);
        const main = await waitForProduct(productId);
        window.clearTimeout(loadingTimer);
        loading.element?.remove();
        if (!main) {
          const currentPath = window.location.pathname.replace(/\/+$/, "");
          const targetPath = new URL(href, window.location.href).pathname.replace(/\/+$/, "");
          if (currentPath !== startingPath && currentPath !== targetPath) return;
          window.location.assign(href);
          return;
        }
        const image = main.querySelector<HTMLImageElement>(".product-detail-image img");
        if (image) {
          const ready = await Promise.race([
            image.decode().then(() => true, () => false),
            new Promise<boolean>((resolve) => window.setTimeout(() => resolve(false), 300)),
          ]);
          if (!ready) return;
        }
        if (!held) return;
        await revealProductPage(direction, pointerY, oldScene, main);
      } catch {
        if (pushed) window.location.replace(href);
      } finally {
        window.clearTimeout(loadingTimer);
        loading.element?.remove();
        held?.remove();
        transitioning.current = false;
        if (!pushed) router.push(href);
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
  href, imageSrc, direction, className, label, children,
}: {
  href: string;
  imageSrc: string;
  direction: Direction;
  className: string;
  label: string;
  children: ReactNode;
}) {
  const navigate = useContext(NavigationContext);
  useEffect(() => {
    const timer = window.setTimeout(() => warmImage(imageSrc), 700);
    return () => window.clearTimeout(timer);
  }, [imageSrc]);
  return (
    <Link
      href={href}
      className={className}
      aria-label={label}
      prefetch
      onPointerEnter={() => warmImage(imageSrc)}
      onFocus={() => warmImage(imageSrc)}
      onClick={(event) => {
        if (!navigate || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        warmImage(imageSrc);
        navigate(href, direction, event.detail ? Math.max(0, Math.min(1, event.clientY / window.innerHeight)) : 0.5);
      }}
    >
      {children}
    </Link>
  );
}
