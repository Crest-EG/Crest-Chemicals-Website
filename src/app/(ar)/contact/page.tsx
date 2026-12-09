import type { Metadata } from "next";
import { ContactPage } from "@/components/site-pages";
import { ar } from "@content/strings/ar";
import { pageStrings } from "@content/strings/pages";
import { pageMetadata } from "@/lib/seo";

const copy = pageStrings.ar.contact;

export const metadata: Metadata = pageMetadata({
  locale: "ar",
  path: "/contact/",
  title: `${copy.title} | كرست للكيماويات`,
  description: copy.intro,
});

export default function ArabicContactPage() {
  return <ContactPage locale="ar" landingStrings={ar} />;
}
