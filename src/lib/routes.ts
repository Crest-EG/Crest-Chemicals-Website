import type { Category, PesticideSubtype } from "../../content/schema";

export type Locale = "ar" | "en";

function trailingSlash(path: string) {
  if (path === "/") return path;
  return path.endsWith("/") ? path : `${path}/`;
}

export function localePath(locale: Locale, path: string) {
  const normalized = trailingSlash(path.startsWith("/") ? path : `/${path}`);
  return locale === "en"
    ? normalized === "/"
      ? "/en/"
      : `/en${normalized}`
    : normalized;
}

export function productPath(locale: Locale, id: string) {
  return localePath(locale, `/products/${id}/`);
}

export function categoryPath(
  locale: Locale,
  category: Category,
  subtype?: PesticideSubtype,
) {
  const suffix = subtype ? `/${subtype}/` : "/";
  return localePath(locale, `/products/category/${category}${suffix}`);
}

export function localizedPath(locale: Locale, pathname: string) {
  const path = pathname || "/";
  const unprefixed = locale === "en" ? path.replace(/^\/en(?=\/|$)/, "") || "/" : path;
  return localePath(locale, unprefixed);
}
