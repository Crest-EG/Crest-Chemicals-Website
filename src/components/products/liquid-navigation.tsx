"use client";

import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { holdProductPage, preloadLiquidRenderer, revealProductPage } from "./liquid-dom";
import { captureProductScene } from "./liquid-scene";
import { LiquidTracePanel } from "./liquid-trace-panel";
import { liquidTrace, traceError } from "./liquid-trace";
import "./liquid-navigation.css";

type Direction = "left" | "right";
type Navigate = (href: string, direction: Direction, pointerY: number, scrollToTop?: boolean) => void;
const NavigationContext = createContext<Navigate | null>(null);
const warmedImages = new Map<string, HTMLImageElement>();

function warmImage(src: string) {
  if (warmedImages.has(src)) return;
  const started = performance.now();
  liquidTrace("image.preload-start", { src });
  const image = new Image();
  image.decoding = "async";
  image.src = src;
  warmedImages.set(src, image);
  if (warmedImages.size > 8) warmedImages.delete(warmedImages.keys().next().value!);
  void image.decode().then(
    () => liquidTrace("image.preload-ready", { src, elapsedMs: Math.round(performance.now() - started) }),
    (error: unknown) => {
      liquidTrace("image.preload-failed", { src, error: traceError(error) });
      if (warmedImages.get(src) === image) warmedImages.delete(src);
    },
  );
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
      liquidTrace("navigation.local-history");
      return;
    } catch (error) {
      liquidTrace("navigation.history-error", { error: traceError(error) });
    }
  }
  router.push(href, { scroll: false });
  liquidTrace("navigation.next-router");
}

export function LiquidNavigationProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const transitioning = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const warm = () => {
      const started = performance.now();
      try {
        preloadLiquidRenderer();
        liquidTrace("webgl.warm-finished", { elapsedMs: Math.round(performance.now() - started) });
      } catch (error) {
        liquidTrace("webgl.warm-error", { error: traceError(error) });
      }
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
      liquidTrace("navigation.reduced-motion");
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
      const started = performance.now();
      try {
        liquidTrace("navigation.start", { target: new URL(href, location.href).pathname, direction });
        const oldScene = captureProductScene();
        liquidTrace("scene.old", { captured: !!oldScene, elapsedMs: Math.round(performance.now() - started) });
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
        liquidTrace("navigation.route", { committed: !!main, aborted: controller.signal.aborted, elapsedMs: Math.round(performance.now() - started) });
        window.clearTimeout(loadingTimer);
        loading.element?.remove();
        // Next owns navigation. A slow response must never force a full reload.
        if (!main) return;
        const image = main.querySelector<HTMLImageElement>(".product-detail-image img");
        if (image) {
          const decoding = performance.now();
          const outcome = await Promise.race([
            image.decode().then(() => "decoded", () => "failed"),
            new Promise<string>((resolve) => window.setTimeout(() => resolve("timeout"), 8000)),
          ]);
          liquidTrace("image.decode", { outcome, elapsedMs: Math.round(performance.now() - decoding), complete: image.complete, width: image.naturalWidth });
          if (outcome !== "decoded" || controller.signal.aborted) return;
        }
        if (!held) return;
        const result = await revealProductPage(direction, pointerY, oldScene, main);
        liquidTrace("navigation.finished", { renderer: result ?? "unavailable", elapsedMs: Math.round(performance.now() - started) });
      } catch (error) {
        liquidTrace("navigation.error", { error: traceError(error), pushed });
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
      <LiquidTracePanel />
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
