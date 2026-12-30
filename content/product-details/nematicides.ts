import type { Product } from "../schema";

export const details = {
  "001": {
    typeLabel: { ar: "مبيد نيماتودي", en: "Nematicide" },
    summary: {
      ar: "مبيد نيماتودي جهازي وبالملامسة، يحتوي على أوكساميل ويكافح نيماتودا تعقد الجذور وتقرحها والتدهور البطيء.",
      en: "A systemic and contact nematicide containing oxamyl, for root-knot, root-lesion and slow-decline nematodes.",
    },
    composition: [{ ingredient: { ar: "أوكساميل", en: "Oxamyl" }, amount: "240 g/L" }],
    formulation: "SL 24%",
    properties: {
      ar: "مبيد جهازي كامل، يعمل بالملامسة ويمتصه النبات من الجذور وينتقل خلال العصارة. يكافح نيماتودا تعقد الجذور وتقرحها والتدهور البطيء ونيماتودا الحويصلات والتقصف.",
      en: "A fully systemic contact nematicide absorbed through roots and transported in the plant sap. The catalogue lists root-knot, root-lesion, slow-decline, cyst and stubby-root nematodes among its targets.",
    },
    modeOfAction: {
      ar: "يؤثر على نقل الإشارات العصبية ويثبط إنزيم أستيل كولين إستريز، ما يؤدي إلى الشلل وموت الآفة.",
      en: "It disrupts nerve-signal transmission by inhibiting acetylcholinesterase, leading to paralysis and pest death.",
    },
    advantages: [
      { ar: "يذوب في الماء لتسهيل توزيعه المتجانس في التربة أو على الأوراق عند الرش.", en: "Water-soluble formulation supports even distribution in soil or on foliage when sprayed." },
      { ar: "يكافح كذلك بعض الحشرات الثاقبة الماصة مثل المن والتربس والجاسيد والبق الدقيقي.", en: "Also controls some sucking pests, including aphids, thrips, leafhoppers and mealybugs." },
    ],
    usageMinistry: [
      { crop: { ar: "الخضروات", en: "Vegetables" }, target: { ar: "نيماتودا تعقد الجذور", en: "Root-knot nematodes" }, rate: { ar: "2–3 لتر / فدان", en: "2–3 L / feddan" } },
      { crop: { ar: "المحاصيل الحقلية", en: "Field crops" }, target: { ar: "نيماتودا تعقد الجذور", en: "Root-knot nematodes" }, rate: { ar: "2–3 لتر / فدان", en: "2–3 L / feddan" } },
      { crop: { ar: "الخضروات", en: "Vegetables" }, target: { ar: "نيماتودا تقرح الجذور", en: "Root-lesion nematodes" }, rate: { ar: "2–3 لتر / فدان", en: "2–3 L / feddan" } },
      { crop: { ar: "المحاصيل الحقلية", en: "Field crops" }, target: { ar: "نيماتودا الحويصلات", en: "Cyst nematodes" }, rate: { ar: "2–3 لتر / فدان", en: "2–3 L / feddan" } },
      { crop: { ar: "الفاكهة", en: "Fruit crops" }, target: { ar: "نيماتودا تقرح الجذور", en: "Root-lesion nematodes" }, rate: { ar: "2–3 لتر / فدان", en: "2–3 L / feddan" } },
      { crop: { ar: "الخضروات", en: "Vegetables" }, target: { ar: "نيماتودا تقصف الجذور", en: "Stubby-root nematodes" }, rate: { ar: "2–3 لتر / فدان", en: "2–3 L / feddan" } },
      { crop: { ar: "الفاكهة", en: "Fruit crops" }, target: { ar: "نيماتودا تعقد الجذور", en: "Root-knot nematodes" }, rate: { ar: "2–3 لتر / فدان", en: "2–3 L / feddan" } },
      { crop: { ar: "الموالح", en: "Citrus" }, target: { ar: "نيماتودا التدهور البطيء", en: "Slow-decline nematodes" }, rate: { ar: "2–3 لتر / فدان", en: "2–3 L / feddan" } },
    ],
    variants: [{ size: "5 L" }],
    origin: { ar: "جمهورية الدومينيكان", en: "Dominican Republic" },
  },
  "002": {
    typeLabel: { ar: "مبيد نيماتودي", en: "Nematicide" },
    summary: {
      ar: "مبيد نيماتودي جهازي وبالملامسة يحتوي على فيناميفوس، ويكافح أنواعًا متعددة من النيماتودا وبعض الحشرات والأكاروسات.",
      en: "A systemic and contact nematicide containing fenamiphos, for several nematodes as well as some insects and mites.",
    },
    composition: [{ ingredient: { ar: "فيناميفوس", en: "Fenamiphos" }, amount: "400 g/L" }],
    formulation: "EC 40%",
    origin: { ar: "تركيا", en: "Türkiye" },
    variants: [{ size: "5 L" }],
    properties: {
      ar: "مبيد نيماتودي جهازي يمتصه النبات عبر الجذور وينتقل مع العصارة، ويؤثر بالملامسة على الآفات المتحركة في التربة. يكافح النيماتودا الداخلية والخارجية وبعض الحشرات الثاقبة الماصة والأكاروسات.",
      en: "A systemic nematicide absorbed through roots and transported in plant sap, also acting by contact on mobile soil pests. Controls endoparasitic and ectoparasitic nematodes as well as some sucking insects and mites.",
    },
    modeOfAction: {
      ar: "يثبط إنزيم أستيل كولين إستريز في الجهاز العصبي للنيماتودا، فيسبب اضطراب الإشارات العصبية والشلل.",
      en: "Inhibits acetylcholinesterase in the nematode nervous system, disrupting nerve signals and causing paralysis.",
    },
    advantages: [
      { ar: "ممتد المفعول ويوفر فترة حماية طويلة نسبيًا، كما يتحمل مدى واسعًا من درجات الحرارة.", en: "Provides relatively long-lasting protection and tolerates a wide temperature range." },
    ],
    usageMinistry: [
      { crop: { ar: "العنب", en: "Grapes" }, target: { ar: "نيماتودا تعقد الجذور", en: "Root-knot nematodes" }, rate: { ar: "3 لتر / فدان", en: "3 L / feddan" }, phi: { ar: "60 يومًا", en: "60 days" } },
    ],
    usageGlobal: [
      { crop: { ar: "الموالح", en: "Citrus" }, target: { ar: "نيماتودا التدهور البطيء", en: "Slow-decline nematodes" }, rate: { ar: "2–2.5 لتر / فدان", en: "2–2.5 L / feddan" } },
      { crop: { ar: "الموالح", en: "Citrus" }, target: { ar: "نيماتودا تعقد الجذور", en: "Root-knot nematodes" }, rate: { ar: "2–2.5 لتر / فدان", en: "2–2.5 L / feddan" } },
      { crop: { ar: "الخضر والطماطم والبطاطس", en: "Vegetables, tomatoes and potatoes" }, target: { ar: "نيماتودا تعقد الجذور", en: "Root-knot nematodes" }, rate: { ar: "2–3 لتر / فدان", en: "2–3 L / feddan" } },
      { crop: { ar: "المحاصيل الحقلية والفول السوداني", en: "Field crops and peanuts" }, target: { ar: "نيماتودا تقرح الجذور", en: "Root-lesion nematodes" }, rate: { ar: "2–2.5 لتر / فدان", en: "2–2.5 L / feddan" } },
    ],
  },
  "003": {
    typeLabel: { ar: "مبيد نيماتودي", en: "Nematicide" },
    summary: {
      ar: "مبيد نيماتودي بالملامسة لمعاملة التربة وحماية منطقة الجذور من النيماتودا وبعض حشرات التربة.",
      en: "A contact nematicide for soil treatment and protection of the root zone against nematodes and some soil insects.",
    },
    composition: [{ ingredient: { ar: "إيثوبروفوس", en: "Ethoprophos" }, amount: "200 g/L" }],
    formulation: "EC 20%",
    origin: { ar: "تركيا", en: "Türkiye" },
    variants: [{ size: "5 L" }],
    properties: {
      ar: "مبيد بالملامسة غير جهازي، يعمل في التربة بتأثير إبادي وقائي وعلاجي لحماية منطقة الجذور من النيماتودا وحشرات التربة.",
      en: "A non-systemic contact nematicide with preventive and curative soil activity that protects the root zone against nematodes and soil insects.",
    },
    modeOfAction: {
      ar: "يؤثر بالملامسة على الجهاز العصبي للآفات المستهدفة.",
      en: "It acts by contact on the nervous system of the target pests.",
    },
    advantages: [
      { ar: "ينتشر في المنطقة المحيطة بالجذور للمساعدة على حمايتها.", en: "Spreads around the root zone to help protect roots." },
      { ar: "يؤثر كذلك على بعض حشرات التربة مثل الديدان السلكية.", en: "Also acts on some soil insects, including wireworms." },
    ],
    usageMinistry: [
      { crop: { ar: "الجزر", en: "Carrots" }, target: { ar: "نيماتودا تعقد الجذور", en: "Root-knot nematodes" }, rate: { ar: "2–3 لتر / فدان", en: "2–3 L / feddan" }, phi: { ar: "60 يومًا", en: "60 days" } },
    ],
    usageGlobal: [
      { crop: { ar: "البطاطس", en: "Potatoes" }, target: { ar: "نيماتودا تعقد الجذور", en: "Root-knot nematodes" }, rate: { ar: "2–3 لتر / فدان", en: "2–3 L / feddan" } },
      { crop: { ar: "البطاطس", en: "Potatoes" }, target: { ar: "نيماتودا الحويصلات", en: "Cyst nematodes" }, rate: { ar: "2–3 لتر / فدان", en: "2–3 L / feddan" } },
      { crop: { ar: "الطماطم والخضروات", en: "Tomatoes and vegetables" }, target: { ar: "نيماتودا تعقد الجذور", en: "Root-knot nematodes" }, rate: { ar: "2–3 لتر / فدان", en: "2–3 L / feddan" } },
      { crop: { ar: "الموز", en: "Bananas" }, target: { ar: "نيماتودا تعقد الجذور وتقرحها", en: "Root-knot and root-lesion nematodes" }, rate: { ar: "2–3 لتر / فدان", en: "2–3 L / feddan" } },
      { crop: { ar: "أشجار الفاكهة والموالح", en: "Fruit trees and citrus" }, target: { ar: "نيماتودا التدهور البطيء وتعقد الجذور", en: "Slow-decline and root-knot nematodes" }, rate: { ar: "2–3 لتر / فدان", en: "2–3 L / feddan" } },
      { crop: { ar: "المحاصيل الحقلية", en: "Field crops" }, target: { ar: "نيماتودا تقصف الجذور", en: "Stubby-root nematodes" }, rate: { ar: "2–3 لتر / فدان", en: "2–3 L / feddan" } },
    ],
  },
} satisfies Partial<Record<string, Partial<Product>>>;
