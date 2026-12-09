import type { Metadata } from "next";
import { FallbackPage } from "@/components/fallback-page";
import { ar } from "@content/strings/ar";

export const metadata: Metadata = {
  title: "الصفحة غير موجودة | كرست للكيماويات",
  robots: { index: false, follow: true },
};

export default function ArabicNotFound() {
  return <FallbackPage locale="ar" strings={ar} kind="notFound" />;
}
