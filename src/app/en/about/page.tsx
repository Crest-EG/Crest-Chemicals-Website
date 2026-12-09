import type { Metadata } from "next";
import { AboutPage } from "@/components/site-pages";
import { en } from "@content/strings/en";
import { pageStrings } from "@content/strings/pages";
import { pageMetadata } from "@/lib/seo";

const copy = pageStrings.en.about;

export const metadata: Metadata = pageMetadata({
  locale: "en",
  path: "/about/",
  title: `${copy.title} | Crest Chemicals`,
  description: copy.intro,
});

export default function EnglishAboutPage() {
  return <AboutPage locale="en" landingStrings={en} />;
}
