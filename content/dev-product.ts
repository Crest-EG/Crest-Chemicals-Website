import { productSchema } from "./schema";

export const demoProduct = productSchema.parse({
  id: "999",
  order: 999,
  category: "pesticides",
  subtype: "fungicides",
  name: { ar: "منتج تجريبي", en: "Demo Product" },
  typeLabel: { ar: "مبيد فطري", en: "Fungicide" },
  summary: {
    ar: "بيانات تجريبية للتحقق من تخطيط صفحة المنتج فقط.",
    en: "Fixture content used only to verify the product page layout.",
  },
  composition: [
    { ingredient: { ar: "مادة تجريبية", en: "Sample ingredient" }, amount: "50%" },
  ],
  formulation: "WG 50%",
  properties: { ar: "خواص تجريبية.", en: "Sample properties." },
  modeOfAction: { ar: "طريقة تأثير تجريبية.", en: "Sample mode of action." },
  advantages: [
    { ar: "ميزة تجريبية أولى.", en: "First sample advantage." },
    { ar: "ميزة تجريبية ثانية.", en: "Second sample advantage." },
  ],
  mixingCompatibility: {
    ar: "معلومة تجريبية لاستخدامها في المعاينة فقط.",
    en: "Sample-only information for layout previews.",
  },
  usageMinistry: [
    {
      crop: { ar: "محصول تجريبي", en: "Sample crop" },
      target: { ar: "هدف تجريبي", en: "Sample target" },
      rate: { ar: "معدل تجريبي", en: "Sample rate" },
      phi: { ar: "فترة تجريبية", en: "Sample interval" },
    },
  ],
  usageGlobal: [
    {
      crop: { ar: "محصول تجريبي", en: "Sample crop" },
      target: { ar: "هدف عالمي تجريبي", en: "Sample global target" },
      rate: { ar: "معدل تجريبي", en: "Sample rate" },
    },
  ],
  variants: [{ size: "1 kg" }, { size: "5 kg" }],
  origin: { ar: "بلد تجريبي", en: "Sample country" },
  technicalSheetUrl: "https://example.com/demo-technical-sheet.pdf",
  pack: "bag",
  featured: true,
  seo: {
    title: { ar: "منتج تجريبي | كرست", en: "Demo Product | Crest" },
    description: {
      ar: "وصف تجريبي لمعاينة بيانات صفحة المنتج.",
      en: "Sample description for previewing a product page.",
    },
  },
});
