type TraceDetails = Record<string, string | number | boolean | null>;
type TraceEntry = {
  time: string;
  ms: number;
  path: string;
  event: string;
  details: TraceDetails;
};

const enabledKey = "crest-liquid-debug";
const entriesKey = "crest-liquid-trace";
const limit = 160;

export function liquidTraceEnabled() {
  if (typeof window === "undefined") return false;
  try {
    const flag = new URLSearchParams(window.location.search).get("liquidDebug");
    if (flag === "1") sessionStorage.setItem(enabledKey, "1");
    if (flag === "0") {
      sessionStorage.removeItem(enabledKey);
      sessionStorage.removeItem(entriesKey);
      return false;
    }
    return sessionStorage.getItem(enabledKey) === "1";
  } catch {
    return false;
  }
}

export function readLiquidTrace(): TraceEntry[] {
  try {
    const entries: unknown = JSON.parse(sessionStorage.getItem(entriesKey) || "[]");
    return Array.isArray(entries) ? entries.slice(-limit) : [];
  } catch {
    return [];
  }
}

export function liquidTrace(event: string, details: TraceDetails = {}) {
  if (!liquidTraceEnabled()) return;
  const entry: TraceEntry = {
    time: new Date().toISOString(),
    ms: Math.round(performance.now()),
    path: window.location.pathname,
    event,
    details,
  };
  try {
    const entries = readLiquidTrace();
    entries.push(entry);
    sessionStorage.setItem(entriesKey, JSON.stringify(entries.slice(-limit)));
  } catch {
    // Diagnostics must never interrupt navigation.
  }
  window.dispatchEvent(new Event("crest-liquid-trace"));
}

export function liquidTraceReport() {
  const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  const resources = performance.getEntriesByType("resource")
    .filter((entry): entry is PerformanceResourceTiming => typeof PerformanceResourceTiming !== "undefined" && entry instanceof PerformanceResourceTiming)
    .flatMap((entry) => {
      try {
        const url = new URL(entry.name);
        if (url.origin !== location.origin || !(/^\/(?:_next\/|(?:en\/)?products\/)/.test(url.pathname))) return [];
        return [{ path: url.pathname, type: entry.initiatorType, durationMs: Math.round(entry.duration), transferSize: entry.transferSize }];
      } catch { return []; }
    }).slice(-40);
  return JSON.stringify({
    build: process.env.NEXT_PUBLIC_LIQUID_BUILD_ID || "local",
    deployment: typeof location !== "undefined" ? location.origin : "",
    viewport: { width: window.innerWidth, height: window.innerHeight, dpr: window.devicePixelRatio },
    navigation: navigation ? {
      type: navigation.type,
      durationMs: Math.round(navigation.duration),
      transferSize: navigation.transferSize,
    } : null,
    resources,
    entries: readLiquidTrace(),
  }, null, 2);
}

export function clearLiquidTrace(disable = false) {
  try {
    sessionStorage.removeItem(entriesKey);
    if (disable) sessionStorage.removeItem(enabledKey);
  } catch {}
  window.dispatchEvent(new Event("crest-liquid-trace"));
}

export function traceError(error: unknown) {
  return error instanceof Error ? `${error.name}: ${error.message}`.slice(0, 300) : "Unknown error";
}
