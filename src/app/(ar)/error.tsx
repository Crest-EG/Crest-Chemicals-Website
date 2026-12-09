"use client";

import { FallbackPage } from "@/components/fallback-page";
import { ar } from "@content/strings/ar";

export default function ArabicError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <FallbackPage locale="ar" strings={ar} kind="error" reset={reset} />;
}
