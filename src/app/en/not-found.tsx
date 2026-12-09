import type { Metadata } from "next";
import { FallbackPage } from "@/components/fallback-page";
import { en } from "@content/strings/en";

export const metadata: Metadata = {
  title: "Page not found | Crest Chemicals",
  robots: { index: false, follow: true },
};

export default function EnglishNotFound() {
  return <FallbackPage locale="en" strings={en} kind="notFound" />;
}
