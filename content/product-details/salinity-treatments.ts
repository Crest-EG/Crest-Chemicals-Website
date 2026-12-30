import type { Product } from "../schema";

export const details = {
  "067": {
    typeLabel: { ar: "معالج ملوحة", en: "Salinity treatment" },
    summary: {
      ar: "معالج ملوحة يحتوي على حمض اللجنوسلفونيك والكالسيوم لتحسين التربة المتأثرة بالأملاح، خاصة أملاح الصوديوم.",
      en: "A salinity treatment containing lignosulfonic acid and calcium for salt-affected soils, especially sodium salts.",
    },
    composition: [
      { ingredient: { ar: "حمض اللجنوسلفونيك", en: "Lignosulfonic acid" }, amount: "36.6%" },
      { ingredient: { ar: "كالسيوم", en: "Calcium" }, amount: "10%" },
    ],
    origin: { ar: "إسبانيا", en: "Spain" },
    properties: { ar: "معالج ملوحة يساعد على تحسين بنية التربة باستبدال الصوديوم بالكالسيوم، وتحسين امتصاص العناصر وتقوية الجذور وتقليل الإجهاد الملحي.", en: "A salinity treatment that improves soil structure by replacing sodium with calcium, supporting nutrient uptake and root strength and reducing salt stress." },
  },
  "068": {
    typeLabel: { ar: "معالج ملوحة", en: "Salinity treatment" },
    summary: {
      ar: "مركب لعلاج الملوحة وتحسين بنية التربة وكفاءة امتصاص العناصر.",
      en: "A salinity treatment for improving soil structure and nutrient uptake.",
    },
    composition: [
      { ingredient: { ar: "بوتاسيوم", en: "Potassium" }, amount: "17.5%" },
      { ingredient: { ar: "كالسيوم", en: "Calcium" }, amount: "15%" },
      { ingredient: { ar: "نيتروجين", en: "Nitrogen" }, amount: "8%" },
      { ingredient: { ar: "كبريت", en: "Sulphur" }, amount: "15.5%" },
      { ingredient: { ar: "حمض الستريك", en: "Citric acid" }, amount: "5%" },
    ],
    origin: { ar: "إسبانيا", en: "Spain" },
    properties: { ar: "تركيبة عناصر متكاملة لتقليل أثر أملاح التربة وتحسين بنية التربة ونفاذيتها وكفاءة امتصاص النبات.", en: "A multi-nutrient blend that reduces the effects of soil salts and improves soil structure, permeability and plant uptake." },
    usageGlobal: [{ crop: { ar: "الأراضي المتأثرة بالملوحة", en: "Saline soils" }, target: { ar: "ري بالتنقيط، وتكرر حسب حالة الأرض كل 15–20 يومًا", en: "Drip irrigation; repeat every 15–20 days depending on soil conditions" }, rate: { ar: "500 جم / فدان", en: "500 g / feddan" } }],
  },
} satisfies Partial<Record<string, Partial<Product>>>;
