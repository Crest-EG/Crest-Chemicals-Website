"use client";

import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { holdProductPage, preloadLiquidRenderer, revealProductPage } from "./liquid-dom";
import { captureProductScene } from "./liquid-scene";
import "./liquid-navigation.css";

type Direction = "left" | "right";
type Navigate = (href: string, direction: Direction, pointerY: number, scrollToTop?: boolean) => void;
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

function waitForProduct(id: string, signal: AbortSignal): Promise<HTMLElement | null> {
  const find = () => {
    const main = document.querySelector<HTMLElement>("main#main-content.product-detail-page");
    return main?.dataset.productId === id ? main : null;
  };
  const current = find();
  if (current) return Promise.resolve(current);
  return new Promise<HTMLElement | null>((resolve) => {
    const finish = (main: HTMLElement | null) => {
      observer.disconnect();
      window.clearTimeout(timeout);
      signal.removeEventListener("abort", abort);
      resolve(main);
    };
    const abort = () => finish(null);
    const observer = new MutationObserver(() => {
      const main = find();
      if (main) finish(main);
    });
    const timeout = window.setTimeout(abort, 15000);
    if (signal.aborted) return abort();
    signal.addEventListener("abort", abort, { once: true });
    observer.observe(document.body, {
      childList: true, subtree: true, attributes: true, attributeFilter: ["data-product-id"],
    });
  });
}

function navigateToProduct(href: string, router: ReturnType<typeof useRouter>) {
  const main = document.querySelector<HTMLElement>("main[data-liquid-local]");
  const current = window.location.pathname.match(/^(\/(?:en\/)?products\/)[^/]+\/?$/);
  const target = new URL(href, window.location.href);
  const next = target.pathname.match(/^(\/(?:en\/)?products\/)[^/]+\/?$/);
  if (main && current && next && target.origin === window.location.origin && current[1] === next[1]) {
    try {
      window.history.pushState(null, "", href);
      return;
    } catch {
      // Fall back to the Next router if history cannot be updated.
    }
  }
  router.push(href, { scroll: false });
}

export function LiquidNavigationProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const transitioning = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const warm = () => {
      try { preloadLiquidRenderer(); } catch { /* WebGL may be unavailable. */ }
    };
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(warm, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(warm, 1000);
    return () => window.clearTimeout(id);
  }, []);

  const navigate = useCallback<Navigate>((href, direction, pointerY, scrollToTop) => {
    if (transitioning.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      navigateToProduct(href, router);
      if (scrollToTop) window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    transitioning.current = true;
    void (async () => {
      let held: ReturnType<typeof holdProductPage> = null;
      let pushed = false;
      const controller = new AbortController();
      const cancel = () => controller.abort();
      window.addEventListener("popstate", cancel, { once: true });
      const loading: { element: HTMLDivElement | null } = { element: null };
      let loadingTimer: number | undefined;
      try {
        const oldScene = captureProductScene();
        held = holdProductPage();
        const parts = new URL(href, window.location.href).pathname.split("/").filter(Boolean);
        const productId = parts[parts.length - 1];
        navigateToProduct(href, router);
        pushed = true;
        if (scrollToTop) window.scrollTo({ top: 0, behavior: "instant" });
        loadingTimer = window.setTimeout(() => {
          loading.element = document.createElement("div");
          loading.element.className = "product-liquid-loading";
          loading.element.setAttribute("aria-hidden", "true");
          document.body.append(loading.element);
        }, 250);
        const main = await waitForProduct(productId, controller.signal);
        window.clearTimeout(loadingTimer);
        loading.element?.remove();
        // Next owns navigation. A slow response must never force a full reload.
        if (!main) return;
        const image = main.querySelector<HTMLImageElement>(".product-detail-image img");
        if (image) {
          const outcome = await Promise.race([
            image.decode().then(() => "decoded", () => "failed"),
            new Promise<string>((resolve) => window.setTimeout(() => resolve("timeout"), 8000)),
          ]);
          if (outcome !== "decoded" || controller.signal.aborted) return;
        }
        if (!held) return;
        await revealProductPage(direction, pointerY, oldScene, main);
      } catch {
        // Animation failures should not interrupt the route transition.
      } finally {
        window.removeEventListener("popstate", cancel);
        window.clearTimeout(loadingTimer);
        loading.element?.remove();
        held?.remove();
        transitioning.current = false;
        if (!pushed) navigateToProduct(href, router);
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
  href, imageSrc, direction, className, label, children, warmOnMount = true, scrollToTop = false,
}: {
  href: string;
  imageSrc: string;
  direction: Direction;
  className: string;
  label: string;
  children: ReactNode;
  warmOnMount?: boolean;
  scrollToTop?: boolean;
}) {
  const navigate = useContext(NavigationContext);
  useEffect(() => {
    if (warmOnMount) warmImage(imageSrc);
  }, [imageSrc, warmOnMount]);
  return (
    <Link
      href={href}
      className={className}
      aria-label={label}
      prefetch={false}
      onPointerEnter={() => warmImage(imageSrc)}
      onFocus={() => warmImage(imageSrc)}
      onClick={(event) => {
        if (!navigate || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        warmImage(imageSrc);
        navigate(href, direction, event.detail ? Math.max(0, Math.min(1, event.clientY / window.innerHeight)) : 0.5, scrollToTop);
      }}
    >
      {children}
    </Link>
  );
}
