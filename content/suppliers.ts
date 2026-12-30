import logos from "../src/components/supplier-logos.json";

export type Supplier = {
  id: string;
  name: { ar: string; en: string };
  country: { ar: string; en: string };
  logo: string;
  url?: string;
};

const countries = {
  usa: { ar: "الولايات المتحدة", en: "USA" },
  spain: { ar: "إسبانيا", en: "Spain" },
  italy: { ar: "إيطاليا", en: "Italy" },
  turkey: { ar: "تركيا", en: "Turkey" },
  lithuania: { ar: "ليتوانيا", en: "Lithuania" },
  greece: { ar: "اليونان", en: "Greece" },
  china: { ar: "الصين", en: "China" },
} as const;

// Countries follow the supplied Our Suppliers reference image.
const supplierCountries: Record<string, keyof typeof countries> = {
  AgroIntesa: "usa",
  "Humic Growth Solutions": "usa",
  Ancumer: "spain",
  Agroalkimia: "spain",
  Crosfield: "italy",
  Menta: "turkey",
  Tarkim: "turkey",
  AgriKey: "turkey",
  IKAR: "lithuania",
  Agrology: "greece",
  Flagchem: "china",
  "Shandong Heyi": "china",
  Sunjoy: "china",
  Runhe: "china",
  Heben: "china",
  Bestgreen: "china",
  Kqiao: "china",
  Ecofarm: "china",
  Liwei: "china",
  Limin: "china",
  Jingbo: "china",
  CXKJ: "china",
  Yisen: "china",
  Ihumate: "china",
  HanHao: "china",
  TIS: "china",
};

export const suppliers: Supplier[] = logos.map(({ alt, src }) => ({
  id: src.split("/").pop()!.replace(".webp", ""),
  name: { ar: alt, en: alt },
  country: countries[supplierCountries[alt]],
  logo: src,
}));
