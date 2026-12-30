"use client";

import { useEffect, useState } from "react";
import { clearLiquidTrace, liquidTrace, liquidTraceEnabled, liquidTraceReport, readLiquidTrace } from "./liquid-trace";
import "./liquid-trace-panel.css";

export function LiquidTracePanel() {
  const [enabled, setEnabled] = useState(false);
  const [open, setOpen] = useState(false);
  const [report, setReport] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!liquidTraceEnabled()) return;
    setEnabled(true);
    liquidTrace("session.start", {
      webgl2Api: typeof WebGL2RenderingContext !== "undefined",
      reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      online: navigator.onLine,
    });
    const refresh = () => setReport(liquidTraceReport());
    window.addEventListener("crest-liquid-trace", refresh);
    refresh();
    const onPageShow = (event: PageTransitionEvent) => liquidTrace("page.show", { persisted: event.persisted });
    const onOffline = () => liquidTrace("network.offline");
    const onOnline = () => liquidTrace("network.online");
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("offline", onOffline);
    window.addEventListener("online", onOnline);
    return () => {
      window.removeEventListener("crest-liquid-trace", refresh);
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("offline", onOffline);
      window.removeEventListener("online", onOnline);
    };
  }, []);

  if (!enabled) return null;
  return (
    <aside className="liquid-trace-panel" dir="ltr" aria-label="Liquid navigation diagnostics">
      {open && (
        <div className="liquid-trace-body">
          <strong>Liquid navigation diagnostics</strong>
          <small>{readLiquidTrace().length} events in this tab</small>
          <textarea readOnly value={report} aria-label="Diagnostic report" onFocus={(event) => event.currentTarget.select()} />
          <div className="liquid-trace-actions">
            <button type="button" onClick={async () => {
              const value = liquidTraceReport();
              setReport(value);
              try {
                await navigator.clipboard.writeText(value);
                setCopied(true);
              } catch {
                setCopied(false);
              }
            }}>{copied ? "Copied" : "Copy report"}</button>
            <button type="button" onClick={() => { clearLiquidTrace(); setCopied(false); }}>Clear</button>
            <button type="button" onClick={() => {
              clearLiquidTrace(true);
              const url = new URL(window.location.href);
              url.searchParams.delete("liquidDebug");
              window.history.replaceState(window.history.state, "", url);
              setEnabled(false);
              setOpen(false);
            }}>Disable</button>
          </div>
        </div>
      )}
      <button type="button" className="liquid-trace-toggle" onClick={() => { setOpen(!open); setCopied(false); setReport(liquidTraceReport()); }}>
        {open ? "Close diagnostics" : "Liquid debug"}
      </button>
    </aside>
  );
}
