"use client";

import LogoLoop from "./logo-loop/LogoLoop";
import logos from "./supplier-logos.json";

export function SupplierStrip({ locale }: { locale: "ar" | "en" }) {
  const isArabic = locale === "ar";

  return (
    <section
      className="supplier-strip"
      aria-labelledby="suppliers-title"
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="supplier-strip-heading page-gutter">
        <span>{isArabic ? "التوريد العالمي" : "Global sourcing"}</span>
        <h2 id="suppliers-title">{isArabic ? "شركات التوريد" : "Our suppliers"}</h2>
      </div>
      <div className="supplier-strip-loop" dir="ltr">
        <LogoLoop
          logos={logos}
          speed={38}
          direction={isArabic ? "right" : "left"}
          logoHeight={54}
          gap={18}
          fadeOutWidth={0.06}
          ariaLabel={isArabic ? "شعارات شركات التوريد" : "Supplier logos"}
        />
      </div>
    </section>
  );
}
