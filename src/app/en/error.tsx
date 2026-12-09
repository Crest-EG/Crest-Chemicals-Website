"use client";

import { FallbackPage } from "@/components/fallback-page";
import { en } from "@content/strings/en";

export default function EnglishError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <FallbackPage locale="en" strings={en} kind="error" reset={reset} />;
}
