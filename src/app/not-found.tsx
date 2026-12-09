import type { Metadata } from "next";
import { FallbackPage } from "@/components/fallback-page";
import { ar } from "@content/strings/ar";
import "./globals.css";

export const metadata: Metadata = {
  title: "الصفحة غير موجودة | كرست للكيماويات",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="fallback-route" lang="ar" dir="rtl">
      <FallbackPage locale="ar" strings={ar} kind="notFound" />
    </div>
  );
}
