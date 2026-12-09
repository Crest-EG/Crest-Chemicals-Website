import type { Metadata } from "next";
import { LegalPage } from "@/components/site-pages";
import { ar } from "@content/strings/ar";
import { pageStrings } from "@content/strings/pages";
import { pageMetadata } from "@/lib/seo";

const copy = pageStrings.ar.legal.terms;

export const metadata: Metadata = pageMetadata({
  locale: "ar",
  path: "/terms/",
  title: `${copy.title} | كرست للكيماويات`,
  description: copy.intro,
});

export default function ArabicTermsPage() {
  return <LegalPage locale="ar" landingStrings={ar} kind="terms" />;
}
