"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

export function RouteScrollReset() {
  const pathname = usePathname();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    function handleSameRouteClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest<HTMLAnchorElement>("a[data-scroll-to-top]");
      if (!link || link.target || link.hasAttribute("download")) return;

      const destination = new URL(link.href, window.location.href);
      const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
      const destinationPath = destination.pathname.replace(/\/+$/, "") || "/";
      if (
        destination.origin !== window.location.origin ||
        destinationPath !== currentPath ||
        destination.search !== window.location.search ||
        destination.hash
      ) {
        return;
      }

      event.preventDefault();
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    document.addEventListener("click", handleSameRouteClick, true);
    return () => document.removeEventListener("click", handleSameRouteClick, true);
  }, []);

  useLayoutEffect(() => {
    if (previousPathname.current === pathname) return;
    const productDetailPath = /^(?:\/en)?\/products\/[^/]+\/?$/;
    const previous = previousPathname.current;
    previousPathname.current = pathname;
    if (previous && pathname && productDetailPath.test(previous) && productDetailPath.test(pathname)) return;
    if (window.location.hash) return;

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
