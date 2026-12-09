"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localizedPath } from "../lib/routes";

type Props = {
  locale: "ar" | "en";
  className: string;
  children: React.ReactNode;
};

export function LocaleSwitchLink({ locale, className, children }: Props) {
  const pathname = usePathname();
  const targetLocale = locale === "ar" ? "en" : "ar";
  const switchPath = pathname?.includes("_not-found") || pathname === "/404"
    ? "/"
    : pathname ?? "/";

  return (
    <Link
      href={localizedPath(targetLocale, switchPath)}
      className={className}
      lang={targetLocale}
    >
      {children}
    </Link>
  );
}
