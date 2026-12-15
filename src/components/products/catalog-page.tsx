import type { Category, PesticideSubtype } from "../../../content/schema";
import type { LandingStrings } from "../../../content/strings/types";
import { CatalogPrototype } from "./product-pages";

type Props = {
  locale: "ar" | "en";
  landingStrings: LandingStrings;
  category?: Category;
  subtype?: PesticideSubtype;
};

export function CatalogPage({ locale, landingStrings, category, subtype }: Props) {
  return (
    <CatalogPrototype
      locale={locale}
      landingStrings={landingStrings}
      category={category}
      subtype={subtype}
    />
  );
}
