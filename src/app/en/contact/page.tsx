import type { Metadata } from "next";
import { ContactPage } from "@/components/site-pages";
import { en } from "@content/strings/en";
import { pageStrings } from "@content/strings/pages";
import { pageMetadata } from "@/lib/seo";

const copy = pageStrings.en.contact;

export const metadata: Metadata = pageMetadata({
  locale: "en",
  path: "/contact/",
  title: `${copy.title} | Crest Chemicals`,
  description: copy.intro,
});

export default function EnglishContactPage() {
  return <ContactPage locale="en" landingStrings={en} />;
}
