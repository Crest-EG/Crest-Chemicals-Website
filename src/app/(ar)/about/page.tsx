import type { Metadata } from "next";
import { AboutPage } from "@/components/site-pages";
import { ar } from "@content/strings/ar";
import { pageStrings } from "@content/strings/pages";
import { pageMetadata } from "@/lib/seo";

const copy = pageStrings.ar.about;

export const metadata: Metadata = pageMetadata({
  locale: "ar",
  path: "/about/",
  title: `${copy.title} | كرست للكيماويات`,
  description: copy.intro,
});

export default function ArabicAboutPage() {
  return <AboutPage locale="ar" landingStrings={ar} />;
}
