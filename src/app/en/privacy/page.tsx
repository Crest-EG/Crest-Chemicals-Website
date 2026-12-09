import type { Metadata } from "next";
import { LegalPage } from "@/components/site-pages";
import { en } from "@content/strings/en";
import { pageStrings } from "@content/strings/pages";
import { pageMetadata } from "@/lib/seo";

const copy = pageStrings.en.legal.privacy;

export const metadata: Metadata = pageMetadata({
  locale: "en",
  path: "/privacy/",
  title: `${copy.title} | Crest Chemicals`,
  description: copy.intro,
});

export default function EnglishPrivacyPage() {
  return <LegalPage locale="en" landingStrings={en} kind="privacy" />;
}
