import type { Product } from "../schema";

export const details = {
  "004": {
    typeLabel: { ar: "مبيد فطري", en: "Fungicide" },
    summary: {
      ar: "مبيد فطري وقائي وعلاجي سريع الامتصاص لمكافحة البياض الزغبي والندوة المتأخرة.",
      en: "A fast-absorbing preventive and curative fungicide for downy mildew and late blight.",
    },
    composition: [{ ingredient: { ar: "سيموكسانيل", en: "Cymoxanil" }, amount: "500 g/kg" }],
    formulation: "WP 50%",
    origin: { ar: "تركيا", en: "Türkiye" },
    properties: {
      ar: "مبيد فطري جهازي موضعي سريع الامتصاص والانتشار لمكافحة البياض الزغبي والندوة المتأخرة على العنب والبطاطس والقرعيات.",
      en: "A fast-absorbing, locally systemic fungicide for downy mildew and late blight in grapes, potatoes and cucurbits.",
    },
    advantages: [
      { ar: "ينتقل سريعًا في أنسجة النبات ولا يتأثر بسقوط الأمطار بعد الرش.", en: "Moves quickly through plant tissues and is not washed off by rain after spraying." },
      { ar: "منخفض السمية وآمن على البيئة والأعداء الحيوية، ومناسب للمحاصيل التصديرية.", en: "Low toxicity, safer for the environment and beneficial organisms, and suitable for export crops." },
    ],
    usageMinistry: [
      { crop: { ar: "الخيار", en: "Cucumber" }, target: { ar: "البياض الزغبي", en: "Downy mildew" }, rate: { ar: "50 جم / 100 لتر ماء", en: "50 g / 100 L water" }, phi: { ar: "7 أيام", en: "7 days" } },
    ],
  },
  "005": {
    typeLabel: { ar: "مبيد فطري", en: "Fungicide" },
    summary: {
      ar: "مبيد فطري للوقاية من أعفان الثمار، ومنها العفن الرمادي، على عدد من المحاصيل.",
      en: "A fungicide for preventing fruit rots, including grey mould, in a range of crops.",
    },
    composition: [{ ingredient: { ar: "بيريميثانيل", en: "Pyrimethanil" }, amount: "800 g/kg" }],
    formulation: "WG 80%",
    origin: { ar: "الصين", en: "China" },
    properties: {
      ar: "مبيد فطري متخصص للوقاية من أعفان الثمار، خاصة العفن الرمادي الناتج عن فطر البوترايتس.",
      en: "A specialist fungicide for preventing fruit rots, particularly grey mould caused by Botrytis." ,
    },
    modeOfAction: {
      ar: "يعمل بالملامسة ويثبط تكوين البروتينات والأحماض الأمينية في الخلايا الفطرية.",
      en: "Acts by contact and inhibits protein and amino-acid formation in fungal cells.",
    },
    advantages: [
      { ar: "للوقاية والعلاج من العفن الرمادي على محاصيل متعددة.", en: "For prevention and treatment of grey mould in multiple crops." },
      { ar: "مناسب لمحاصيل التصدير وفق ما يورده الكتالوج.", en: "Suitable for export crops as stated in the catalogue." },
    ],
    usageMinistry: [
      { crop: { ar: "العنب", en: "Grapes" }, target: { ar: "أعفان الثمار", en: "Fruit rots" }, rate: { ar: "75 جم / 100 لتر ماء", en: "75 g / 100 L water" }, phi: { ar: "10 أيام", en: "10 days" } },
    ],
    usageGlobal: [
      { crop: { ar: "الطماطم", en: "Tomatoes" }, target: { ar: "أعفان الثمار", en: "Fruit rots" }, rate: { ar: "75 جم / 100 لتر ماء", en: "75 g / 100 L water" } },
      { crop: { ar: "الخوخ", en: "Peaches" }, target: { ar: "العفن الرمادي", en: "Grey mould" }, rate: { ar: "75 جم / 100 لتر ماء", en: "75 g / 100 L water" } },
      { crop: { ar: "الفراولة", en: "Strawberries" }, target: { ar: "أعفان الثمار", en: "Fruit rots" }, rate: { ar: "75 جم / 100 لتر ماء", en: "75 g / 100 L water" } },
    ],
  },
  "006": {
    typeLabel: { ar: "مبيد فطري", en: "Fungicide" },
    summary: {
      ar: "مبيد فطري جهازي وقائي وعلاجي يحتوي على بروبيكونازول.",
      en: "A systemic preventive and curative fungicide containing propiconazole.",
    },
    composition: [{ ingredient: { ar: "بروبيكونازول", en: "Propiconazole" }, amount: "250 g/L" }],
    formulation: "EC 25%",
    origin: { ar: "الصين", en: "China" },
    properties: {
      ar: "مبيد فطري جهازي وقائي وعلاجي، يمتص عبر الأوراق والسيقان وينتقل داخل العصارة النباتية.",
      en: "A systemic preventive and curative fungicide absorbed through leaves and stems and transported in the plant sap.",
    },
    modeOfAction: {
      ar: "يثبط التخليق الحيوي للإرغوستيرول الضروري لبناء أغشية الفطريات، فيوقف نمو الميسيليوم وتكوين الجراثيم.",
      en: "Inhibits biosynthesis of ergosterol, needed for fungal cell membranes, stopping mycelial growth and spore formation.",
    },
    advantages: [
      { ar: "يوفر حماية للنموات الحديثة، ويقاوم الغسيل بمياه الأمطار بعد فترة قصيرة من الرش.", en: "Protects new growth and resists rain wash-off after a short period following application." },
    ],
    usageMinistry: [
      { crop: { ar: "المانجو", en: "Mango" }, target: { ar: "البياض الدقيقي", en: "Powdery mildew" }, rate: { ar: "15 سم³ / 100 لتر ماء", en: "15 mL / 100 L water" }, phi: { ar: "90 يومًا", en: "90 days" } },
    ],
    usageGlobal: [
      { crop: { ar: "القمح", en: "Wheat" }, target: { ar: "الصدأ الأصفر", en: "Yellow rust" }, rate: { ar: "25 سم³ / 100 لتر ماء", en: "25 mL / 100 L water" } },
      { crop: { ar: "محاصيل حقلية وخضروات", en: "Field crops and vegetables" }, target: { ar: "الأصداء والتبقعات والندوة البدرية", en: "Rusts, leaf spots and early blight" }, rate: { ar: "100 سم³ / 100 لتر ماء", en: "100 mL / 100 L water" } },
    ],
  },
  "007": {
    typeLabel: { ar: "مبيد فطري", en: "Fungicide" },
    summary: {
      ar: "مبيد فطري لمكافحة أعفان الجذور والتصمغات والبياض الزغبي والندوة المتأخرة.",
      en: "A fungicide for root rots and gummosis, as well as downy mildew and late blight.",
    },
    composition: [{ ingredient: { ar: "فوسيتيل ألومنيوم", en: "Fosetyl-aluminium" }, amount: "900 g/kg" }],
    formulation: "SP 90%",
    origin: { ar: "الصين", en: "China" },
    properties: {
      ar: "مبيد فطري وقائي وعلاجي جهازي كامل لمكافحة أعفان الجذور والتصمغات والبياض الزغبي والندوة المتأخرة.",
      en: "A fully systemic preventive and curative fungicide for root rots, gummosis, downy mildew and late blight.",
    },
    modeOfAction: {
      ar: "ينتقل في الخشب واللحاء ويثبط تكوين الفوسفوليبيدات في جدار الخلية الفطرية.",
      en: "Moves through both xylem and phloem and inhibits phospholipid synthesis in fungal cell walls.",
    },
    advantages: [
      { ar: "واسع المدى، ويمكن استخدامه حقنًا مع الري أو رشًا على المجموع الخضري.", en: "Broad-spectrum and can be applied through irrigation or sprayed on foliage." },
      { ar: "آمن على البيئة والأعداء الحيوية.", en: "Safe for the environment and beneficial organisms." },
    ],
    usageMinistry: [
      { crop: { ar: "الموالح", en: "Citrus" }, target: { ar: "التصمغ", en: "Gummosis" }, rate: { ar: "900 جم / فدان حقنًا مع مياه الري", en: "900 g / feddan through irrigation" }, phi: { ar: "60 يومًا", en: "60 days" } },
    ],
  },
  "008": {
    typeLabel: { ar: "مبيد فطري", en: "Fungicide" },
    summary: {
      ar: "مبيد كبريت ميكروني للوقاية من البياض الدقيقي والجرب، ومذكور بالكتالوج للاستخدام على محاصيل منها العنب والقرعيات والمانجو.",
      en: "A micronized sulphur fungicide for powdery mildew and scab; the catalogue lists crops including grapes, cucurbits and mango.",
    },
    composition: [{ ingredient: { ar: "كبريت ميكروني", en: "Micronized sulphur" }, amount: "800 g/kg" }],
    formulation: "WDG 80%",
    origin: { ar: "الهند", en: "India" },
    properties: {
      ar: "مبيد كبريت ميكروني للوقاية من البياض الدقيقي والجرب، ويمد النبات بالكبريت. يعمل بالملامسة ويساعد على الحد من الأكاروسات.",
      en: "A micronized sulphur fungicide for powdery mildew and scab that also supplies sulphur. It acts by contact and helps suppress mites.",
    },
    advantages: [
      { ar: "آمن على الأعداء الحيوية ومناسب لبرامج المكافحة المتكاملة والمحاصيل التصديرية.", en: "Safe for beneficial organisms and suitable for integrated pest management and export crops." },
    ],
    modeOfAction: {
      ar: "يؤثر بالملامسة ويسبب ترسيب محتويات الخلية الفطرية.",
      en: "Acts by contact and causes fungal cell contents to precipitate.",
    },
    mixingCompatibility: {
      ar: "لا يقبل الخلط مع الزيوت المعدنية.",
      en: "Do not mix with mineral oils.",
    },
    usageMinistry: [
      { crop: { ar: "الشمام", en: "Melon" }, target: { ar: "البياض الدقيقي", en: "Powdery mildew" }, rate: { ar: "250 جم / 100 لتر ماء", en: "250 g / 100 L water" }, phi: { ar: "5 أيام", en: "5 days" } },
    ],
    usageGlobal: [
      { crop: { ar: "العنب", en: "Grapes" }, target: { ar: "البياض الدقيقي", en: "Powdery mildew" }, rate: { ar: "250 جم / 100 لتر ماء", en: "250 g / 100 L water" } },
      { crop: { ar: "القرعيات", en: "Cucurbits" }, target: { ar: "الأكاروسات", en: "Mites" }, rate: { ar: "200–300 جم / 100 لتر ماء", en: "200–300 g / 100 L water" } },
      { crop: { ar: "المانجو", en: "Mango" }, target: { ar: "البياض الدقيقي", en: "Powdery mildew" }, rate: { ar: "250 جم / 100 لتر ماء", en: "250 g / 100 L water" } },
    ],
  },
  "009": {
    typeLabel: { ar: "مبيد فطري", en: "Fungicide" },
    summary: {
      ar: "مبيد فطري جهازي واسع المدى لمكافحة البياض الدقيقي وأعفان الثمار وبعض أمراض التربة.",
      en: "A broad-spectrum systemic fungicide for powdery mildew, fruit rots and some soil-borne diseases.",
    },
    composition: [{ ingredient: { ar: "ثيوفانات ميثيل", en: "Thiophanate-methyl" }, amount: "700 g/kg" }],
    formulation: "WP 70%",
    origin: { ar: "الصين", en: "China" },
    properties: {
      ar: "مبيد فطري جهازي واسع المدى لمكافحة البياض الدقيقي والتبقعات وأعفان الثمار وبعض أمراض التربة مثل الفيوزاريوم والفيرتيسيليوم.",
      en: "A broad-spectrum systemic fungicide for powdery mildew, leaf spots, fruit rots and some soil diseases, including Fusarium and Verticillium.",
    },
    modeOfAction: {
      ar: "يمتصه النبات عبر الأوراق والجذور وينتقل في العصارة. يوقف الانقسام الميتوزي للخلايا الفطرية ويثبط تكوين الخيوط المغزلية.",
      en: "Absorbed through leaves and roots and transported in the plant sap. It stops fungal cell mitosis and inhibits spindle formation.",
    },
    advantages: [
      { ar: "يمكن استخدامه حقنًا مع مياه الري لمكافحة بعض أمراض التربة.", en: "Can be applied through irrigation against some soil diseases." },
      { ar: "آمن على الأعداء الحيوية والمفترسات.", en: "Safe for beneficial organisms and predators." },
    ],
    mixingCompatibility: {
      ar: "يقبل الخلط مع معظم المبيدات والأسمدة الشائعة، مع إجراء تجربة خلط أولًا.",
      en: "Compatible with most commonly used pesticides and fertilizers; perform a jar test first.",
    },
    usageMinistry: [
      { crop: { ar: "التفاح", en: "Apples" }, target: { ar: "الجرب", en: "Scab" }, rate: { ar: "65 جم / 100 لتر ماء", en: "65 g / 100 L water" }, phi: { ar: "14 يومًا", en: "14 days" } },
    ],
    usageGlobal: [
      { crop: { ar: "العنب", en: "Grapes" }, target: { ar: "البياض الدقيقي والعفن الرمادي", en: "Powdery mildew and grey mould" }, rate: { ar: "65–80 جم / 100 لتر ماء", en: "65–80 g / 100 L water" } },
      { crop: { ar: "القرعيات", en: "Cucurbits" }, target: { ar: "البياض الدقيقي", en: "Powdery mildew" }, rate: { ar: "65–80 جم / 100 لتر ماء", en: "65–80 g / 100 L water" } },
      { crop: { ar: "التفاح والكمثرى", en: "Apples and pears" }, target: { ar: "البياض الدقيقي وأعفان الثمار", en: "Powdery mildew and fruit rots" }, rate: { ar: "65–80 جم / 100 لتر ماء", en: "65–80 g / 100 L water" } },
      { crop: { ar: "الفراولة", en: "Strawberries" }, target: { ar: "البياض الدقيقي وتبقعات الأوراق", en: "Powdery mildew and leaf spots" }, rate: { ar: "65–80 جم / 100 لتر ماء", en: "65–80 g / 100 L water" } },
      { crop: { ar: "البقوليات", en: "Legumes" }, target: { ar: "العفن الرمادي والعفن الأبيض والأنثراكنوز", en: "Grey mould, white rot and anthracnose" }, rate: { ar: "65–80 جم / 100 لتر ماء", en: "65–80 g / 100 L water" } },
      { crop: { ar: "المانجو", en: "Mango" }, target: { ar: "البياض الدقيقي والأنثراكنوز", en: "Powdery mildew and anthracnose" }, rate: { ar: "65–80 جم / 100 لتر ماء", en: "65–80 g / 100 L water" } },
    ],
  },
  "010": {
    typeLabel: { ar: "مبيد فطري", en: "Fungicide" },
    summary: { ar: "مبيد فطري وقائي وعلاجي يحتوي على دايميثومورف وبيراكلوستروبين لمكافحة البياض والندوات وأعفان الثمار.", en: "A preventive and curative fungicide containing dimethomorph and pyraclostrobin for mildews, blights and fruit rots." },
    composition: [
      { ingredient: { ar: "دايميثومورف", en: "Dimethomorph" }, amount: "120 g/kg" },
      { ingredient: { ar: "بيراكلوستروبين", en: "Pyraclostrobin" }, amount: "67 g/kg" },
    ],
    formulation: "WG 12% + WG 6.7%",
    origin: { ar: "الصين", en: "China" },
    properties: {
      ar: "مبيد فطري وقائي وعلاجي واسع المجال وسريع الامتصاص لمكافحة البياض الزغبي والدقيقي والندوات وأعفان الثمار.",
      en: "A broad-spectrum, fast-absorbing preventive and curative fungicide for mildews, blights and fruit rots.",
    },
    modeOfAction: {
      ar: "يمنع الدايميثومورف تكوين جدار الخلية الفطرية، بينما يؤثر البيراكلوستروبين في الميتوكوندريا ومصادر الطاقة.",
      en: "Dimethomorph inhibits fungal cell-wall formation, while pyraclostrobin affects mitochondrial energy production.",
    },
    usageMinistry: [
      { crop: { ar: "العنب", en: "Grapes" }, target: { ar: "البياض الدقيقي", en: "Powdery mildew" }, rate: { ar: "100 جم / 100 لتر ماء", en: "100 g / 100 L water" }, phi: { ar: "7 أيام", en: "7 days" } },
    ],
    usageGlobal: [
      { crop: { ar: "البطاطس", en: "Potatoes" }, target: { ar: "الندوة المتأخرة", en: "Late blight" }, rate: { ar: "100 جم / 100 لتر ماء", en: "100 g / 100 L water" } },
      { crop: { ar: "العنب", en: "Grapes" }, target: { ar: "البياض الدقيقي والبياض الزغبي وأعفان الثمار", en: "Powdery mildew, downy mildew and fruit rots" }, rate: { ar: "200–300 جم / 100 لتر ماء", en: "200–300 g / 100 L water" } },
      { crop: { ar: "القرعيات", en: "Cucurbits" }, target: { ar: "البياض الدقيقي والبياض الزغبي", en: "Powdery mildew and downy mildew" }, rate: { ar: "100 جم / 100 لتر ماء", en: "100 g / 100 L water" } },
      { crop: { ar: "البصل", en: "Onions" }, target: { ar: "البياض الزغبي واللطعة الأرجوانية", en: "Downy mildew and purple blotch" }, rate: { ar: "300–400 جم / فدان", en: "300–400 g / feddan" } },
    ],
  },
  "011": {
    typeLabel: { ar: "مبيد فطري", en: "Fungicide" },
    summary: {
      ar: "مبيد فطري وقائي وعلاجي يحتوي على كلوروثالونيل وأزوكسي ستروبين.",
      en: "A preventive and curative fungicide containing chlorothalonil and azoxystrobin.",
    },
    composition: [
      { ingredient: { ar: "كلوروثالونيل", en: "Chlorothalonil" }, amount: "500 g/L" },
      { ingredient: { ar: "أزوكسي ستروبين", en: "Azoxystrobin" }, amount: "60 g/L" },
    ],
    formulation: "SC 50% + SC 6%",
    origin: { ar: "الصين", en: "China" },
    properties: {
      ar: "مبيد فطري وقائي وعلاجي واسع المدى لمكافحة أمراض مثل لفحة الساق الصمغية في القرعيات وتبقعات الأوراق والندوات المبكرة والمتأخرة.",
      en: "A broad-spectrum preventive and curative fungicide for diseases including gummy stem blight in cucurbits, leaf spots, and early and late blights.",
    },
    modeOfAction: {
      ar: "يعمل الكلوروثالونيل بالملامسة ويؤثر في بروتوبلازم الخلية الفطرية، بينما يمتص النبات الأزوكسى ستروبين وينتقل في العصارة ليوقف التنفس في الميتوكوندريا.",
      en: "Chlorothalonil acts by contact on fungal cell protoplasm. Azoxystrobin is absorbed and transported in the plant sap, where it inhibits mitochondrial respiration.",
    },
    advantages: [
      { ar: "يوفر حماية لأنسجة النبات من مهاجمة الفطريات.", en: "Protects plant tissues from fungal attack." },
      { ar: "يؤثر على أمراض فطرية متعددة، ومناسب للاستخدام ضمن برامج المكافحة.", en: "Acts on multiple fungal diseases and is suited to use in crop protection programmes." },
    ],
    usageMinistry: [
      { crop: { ar: "الكنتالوب", en: "Cantaloupe" }, target: { ar: "لفحة الساق الصمغية", en: "Gummy stem blight" }, rate: { ar: "250 سم³ / 100 لتر ماء", en: "250 mL / 100 L water" }, phi: { ar: "7 أيام", en: "7 days" } },
    ],
    usageGlobal: [
      { crop: { ar: "الطماطم", en: "Tomatoes" }, target: { ar: "تبقع رأس المسمار والندوتان المبكرة والمتأخرة", en: "Nailhead spot, early blight and late blight" }, rate: { ar: "500 سم³ / فدان", en: "500 mL / feddan" } },
      { crop: { ar: "بنجر السكر", en: "Sugar beet" }, target: { ar: "التبقع السركسبوري", en: "Cercospora leaf spot" }, rate: { ar: "500 سم³ / فدان", en: "500 mL / feddan" } },
      { crop: { ar: "الفلفل", en: "Peppers" }, target: { ar: "البياض الدقيقي", en: "Powdery mildew" }, rate: { ar: "500 سم³ / فدان", en: "500 mL / feddan" } },
      { crop: { ar: "الفراولة", en: "Strawberries" }, target: { ar: "تبقعات الأوراق", en: "Leaf spots" }, rate: { ar: "500 سم³ / فدان", en: "500 mL / feddan" } },
      { crop: { ar: "البسلة", en: "Peas" }, target: { ar: "لفحة الأسكوكيتا", en: "Ascochyta blight" }, rate: { ar: "500 سم³ / فدان", en: "500 mL / feddan" } },
    ],
  },
  "012": {
    typeLabel: { ar: "مبيد فطري", en: "Fungicide" },
    summary: {
      ar: "مبيد فطري وقائي وعلاجي يحتوي على سيموكسانيل وفاموكسادون لمكافحة أمراض منها الندوة المتأخرة والبياض الزغبي.",
      en: "A preventive and curative fungicide containing cymoxanil and famoxadone for diseases including late blight and downy mildew.",
    },
    composition: [
      { ingredient: { ar: "سيموكسانيل", en: "Cymoxanil" }, amount: "30%" },
      { ingredient: { ar: "فاموكسادون", en: "Famoxadone" }, amount: "22.5%" },
    ],
    formulation: "WG 52.5%",
    origin: { ar: "الصين", en: "China" },
    properties: {
      ar: "مبيد فطري وقائي وعلاجي سريع الامتصاص والانتشار لمكافحة الندوة المتأخرة والبياض الزغبي.",
      en: "A fast-absorbing and spreading preventive and curative fungicide for late blight and downy mildew.",
    },
    advantages: [
      { ar: "يحقق حماية سريعة وفعالية مزدوجة، ولا يتأثر بسقوط الأمطار بعد الرش.", en: "Provides fast, dual-action protection and is not washed off by rain after spraying." },
      { ar: "مناسب لبرامج المكافحة المتكاملة وآمن على البيئة وفق الكتالوج.", en: "Suitable for integrated pest management and described as environmentally safe in the catalogue." },
    ],
    usageMinistry: [
      { crop: { ar: "العنب", en: "Grapes" }, target: { ar: "البياض الزغبي", en: "Downy mildew" }, rate: { ar: "30 جم / 100 لتر ماء", en: "30 g / 100 L water" }, phi: { ar: "15 يومًا للأوراق، 10 أيام للثمار", en: "15 days for leaves, 10 days for fruit" } },
    ],
    usageGlobal: [
      { crop: { ar: "البطاطس", en: "Potatoes" }, target: { ar: "الندوة المتأخرة", en: "Late blight" }, rate: { ar: "240 جم / فدان", en: "240 g / feddan" } },
      { crop: { ar: "البصل والقرعيات", en: "Onions and cucurbits" }, target: { ar: "البياض الزغبي", en: "Downy mildew" }, rate: { ar: "50 جم / 100 لتر ماء", en: "50 g / 100 L water" } },
      { crop: { ar: "الطماطم", en: "Tomatoes" }, target: { ar: "الندوة المتأخرة", en: "Late blight" }, rate: { ar: "50 جم / 100 لتر ماء", en: "50 g / 100 L water" } },
      { crop: { ar: "العنب", en: "Grapes" }, target: { ar: "البياض الزغبي", en: "Downy mildew" }, rate: { ar: "50 جم / 100 لتر ماء", en: "50 g / 100 L water" } },
    ],
  },
  "013": {
    typeLabel: { ar: "مبيد فطري", en: "Fungicide" },
    summary: {
      ar: "مبيد فطري متخصص لمعاملة التربة ومكافحة أعفان الجذور، ويذكر الكتالوج تأثيره على نمو الجذور.",
      en: "A soil-treatment fungicide for root rots; the catalogue also notes an effect on root growth.",
    },
    composition: [{ ingredient: { ar: "هيمكسازول", en: "Hymexazol" }, amount: "700 g/kg" }],
    formulation: "SP 70%",
    origin: { ar: "الصين", en: "China" },
    properties: {
      ar: "مبيد فطري متخصص لمكافحة أعفان الجذور الناتجة عن الفيوزاريوم والفيرتيسيليوم والبيثيوم، ويستخدم مع مياه الري.",
      en: "A specialist fungicide for root rots caused by Fusarium, Verticillium and Pythium, applied through irrigation.",
    },
    modeOfAction: {
      ar: "ينتقل مع العصارة خلال الخشب ويؤثر على نواة الخلية الفطرية، كما يساهم في تنشيط نمو الجذور والشعيرات الجذرية.",
      en: "Moves in the xylem sap and affects the fungal cell nucleus; the catalogue also notes stimulation of roots and root hairs.",
    },
    advantages: [
      { ar: "يوفر حماية ممتدة من أعفان الجذور، وآمن على البيئة والأعداء الحيوية.", en: "Provides extended root-rot protection and is described as safe for the environment and beneficial organisms." },
    ],
    usageMinistry: [
      { crop: { ar: "الخيار", en: "Cucumber" }, target: { ar: "أعفان الجذور", en: "Root rots" }, rate: { ar: "250 جم / فدان", en: "250 g / feddan" }, phi: { ar: "45 يومًا", en: "45 days" } },
    ],
  },
  "014": {
    typeLabel: { ar: "مبيد فطري", en: "Fungicide" },
    summary: { ar: "مبيد فطري جهازي مزدوج الفعالية لمعاملة البذور والتربة ومكافحة أعفان الجذور وموت البادرات.", en: "A dual-action systemic fungicide for seed and soil treatment against root rots and seedling damping-off." },
    composition: [
      { ingredient: { ar: "هيمكسازول", en: "Hymexazol" }, amount: "250 g/kg" },
      { ingredient: { ar: "ميتالاكسيل-إم", en: "Metalaxyl-M" }, amount: "50 g/kg" },
    ],
    formulation: "SL 25% + SL 5%",
    origin: { ar: "الصين", en: "China" },
    properties: {
      ar: "مبيد فطري جهازي مزدوج الفعالية لمعاملة البذور أو الحقن مع مياه الري ومكافحة أعفان الجذور وموت البادرات.",
      en: "A dual-action systemic fungicide for seed treatment or application through irrigation against root rots and seedling damping-off.",
    },
    modeOfAction: {
      ar: "يتداخل الهيمكسازول مع تكوين الأحماض النووية في الفطر، بينما يثبط ميتالاكسيل-إم تكوين البروتين في الفطريات البيضية.",
      en: "Hymexazol interferes with fungal nucleic-acid synthesis, while metalaxyl-M inhibits protein synthesis in oomycetes.",
    },
    advantages: [
      { ar: "يساعد الهيمكسازول على تنشيط نمو المجموع الجذري، ويجمع المنتج بين طريقتي تأثير مختلفتين.", en: "Hymexazol supports root growth, and the product combines two different modes of action." },
    ],
    usageMinistry: [
      { crop: { ar: "الفول السوداني", en: "Peanuts" }, target: { ar: "أعفان الجذور وموت البادرات", en: "Root rots and seedling damping-off" }, rate: { ar: "1 سم³ / 3 كجم تقاوي", en: "1 mL / 3 kg seed" }, phi: { ar: "120 يومًا", en: "120 days" } },
    ],
  },
  "015": {
    typeLabel: { ar: "مبيد فطري", en: "Fungicide" },
    summary: {
      ar: "مبيد فطري وقائي وعلاجي لمكافحة أمراض منها الندوة المتأخرة والعفن الأبيض والجرب المسحوقي.",
      en: "A preventive and curative fungicide for diseases including late blight, white rot and powdery scab.",
    },
    composition: [{ ingredient: { ar: "فلوازينام", en: "Fluazinam" }, amount: "500 g/L" }],
    formulation: "SC 50%",
    origin: { ar: "الصين", en: "China" },
    properties: {
      ar: "مبيد فطري وقائي وعلاجي سريع التأثير لمكافحة الندوة المتأخرة والعفن الأبيض والجرب المسحوقي في البطاطس.",
      en: "A fast-acting preventive and curative fungicide for late blight, white rot and powdery scab in potatoes.",
    },
    modeOfAction: {
      ar: "ينفذ خلال المجموع الخضري ويمنع إنبات الجراثيم ويؤثر على الفطر في الميتوكوندريا.",
      en: "Penetrates foliage, inhibits spore germination and affects fungal mitochondria.",
    },
    advantages: [
      { ar: "يوفر حماية ممتدة لجميع أجزاء النبات، ولم تُسجل له حالات مقاومة حسب الكتالوج.", en: "Provides extended protection to the plant; the catalogue reports no recorded resistance cases." },
      { ar: "منخفض السمية وآمن على البيئة والأعداء الحيوية وفق الكتالوج.", en: "Described in the catalogue as low-toxicity and safe for the environment and beneficial organisms." },
    ],
    usageMinistry: [
      { crop: { ar: "العنب", en: "Grapes" }, target: { ar: "البياض الزغبي", en: "Downy mildew" }, rate: { ar: "50 سم³ / 100 لتر ماء", en: "50 mL / 100 L water" }, phi: { ar: "12 يومًا", en: "12 days" } },
    ],
    usageGlobal: [
      { crop: { ar: "البطاطس", en: "Potatoes" }, target: { ar: "الندوة المتأخرة", en: "Late blight" }, rate: { ar: "50 سم³ / 100 لتر ماء", en: "50 mL / 100 L water" } },
      { crop: { ar: "العنب", en: "Grapes" }, target: { ar: "البياض الزغبي", en: "Downy mildew" }, rate: { ar: "50 سم³ / 100 لتر ماء", en: "50 mL / 100 L water" } },
      { crop: { ar: "البصل", en: "Onions" }, target: { ar: "البياض الزغبي", en: "Downy mildew" }, rate: { ar: "50 سم³ / 100 لتر ماء", en: "50 mL / 100 L water" } },
    ],
  },
  "016": {
    typeLabel: { ar: "مبيد فطري", en: "Fungicide" },
    summary: {
      ar: "مبيد فطري وقائي وعلاجي يحتوي على دايميثومورف وأزوكسي ستروبين لمكافحة طيف من الأمراض الفطرية.",
      en: "A preventive and curative fungicide for late blight, downy mildew and leaf spots.",
    },
    composition: [
      { ingredient: { ar: "دايميثومورف", en: "Dimethomorph" }, amount: "500 g/kg" },
      { ingredient: { ar: "أزوكسي ستروبين", en: "Azoxystrobin" }, amount: "200 g/kg" },
    ],
    formulation: "WG 50% + WG 20%",
    origin: { ar: "الصين", en: "China" },
    properties: {
      ar: "مبيد فطري وقائي وعلاجي واسع المدى لمكافحة الندوات المتأخرة والبياض الزغبي وتبقعات الأوراق واللطعة الأرجوانية.",
      en: "A broad-spectrum preventive and curative fungicide for late blights, downy mildew, leaf spots and purple blotch.",
    },
    modeOfAction: {
      ar: "يمتص الدايميثومورف ويُخزن في الأوراق ويمنع تكوين الجدار الخلوي، بينما ينتقل الأزوكسى ستروبين في العصارة ويثبط التنفس في الميتوكوندريا.",
      en: "Dimethomorph is absorbed and stored in leaves, inhibiting cell-wall formation; azoxystrobin moves in the sap and inhibits mitochondrial respiration.",
    },
    usageMinistry: [
      { crop: { ar: "الثوم", en: "Garlic" }, target: { ar: "البياض الزغبي", en: "Downy mildew" }, rate: { ar: "200 جم / فدان", en: "200 g / feddan" }, phi: { ar: "45 يومًا", en: "45 days" } },
    ],
    usageGlobal: [
      { crop: { ar: "الطماطم", en: "Tomatoes" }, target: { ar: "البياض الزغبي والندوة المتأخرة", en: "Downy mildew and late blight" }, rate: { ar: "200 جم / فدان", en: "200 g / feddan" } },
      { crop: { ar: "البطاطس", en: "Potatoes" }, target: { ar: "الندوة المتأخرة", en: "Late blight" }, rate: { ar: "200 جم / فدان", en: "200 g / feddan" } },
      { crop: { ar: "بنجر السكر", en: "Sugar beet" }, target: { ar: "التبقع السركسبوري", en: "Cercospora leaf spot" }, rate: { ar: "200 جم / فدان", en: "200 g / feddan" } },
    ],
  },
  "017": {
    typeLabel: { ar: "مبيد فطري", en: "Fungicide" },
    summary: {
      ar: "مبيد فطري وقائي وعلاجي لمكافحة أمراض التربة وأعفان الجذور.",
      en: "A preventive and curative fungicide for soil-borne diseases and root rots.",
    },
    composition: [
      { ingredient: { ar: "أزوكسي ستروبين", en: "Azoxystrobin" }, amount: "282 g/L" },
      { ingredient: { ar: "ميتالاكسيل-إم", en: "Metalaxyl-M" }, amount: "108 g/L" },
    ],
    formulation: "SC 39%",
    origin: { ar: "الصين", en: "China" },
    properties: {
      ar: "مبيد فطري وقائي وعلاجي لمكافحة أمراض المجموع الجذري مثل البيثيوم والفيتوفثورا والريزوكتونيا.",
      en: "A preventive and curative fungicide for root diseases including Pythium, Phytophthora and Rhizoctonia.",
    },
    modeOfAction: {
      ar: "يؤثر بالملامسة حول منطقة الجذور، كما ينتقل خلال العصارة؛ ويوقف الأزوكسى ستروبين التنفس ويؤثر ميتالاكسيل-إم في تكوين الأحماض النووية.",
      en: "Acts by contact around roots and moves in the plant sap; azoxystrobin inhibits respiration while metalaxyl-M interferes with nucleic-acid formation.",
    },
    advantages: [
      { ar: "يوفر حماية طويلة نسبيًا ويساعد على الحفاظ على الجذور وجودة الثمار.", en: "Provides relatively long protection and helps maintain root health and fruit quality." },
      { ar: "متوافق مع برامج المكافحة المتكاملة.", en: "Compatible with integrated pest management programmes." },
    ],
    usageMinistry: [
      { crop: { ar: "الخيار", en: "Cucumber" }, target: { ar: "أعفان الجذور", en: "Root rots" }, rate: { ar: "500 سم³ / فدان", en: "500 mL / feddan" }, phi: { ar: "45 يومًا", en: "45 days" } },
    ],
  },
  "018": {
    typeLabel: { ar: "مبيد فطري", en: "Fungicide" },
    summary: {
      ar: "مبيد فطري جهازي يجمع بين دايفينوكونازول وبروبيكونازول لمكافحة طيف واسع من الأمراض الفطرية.",
      en: "A systemic fungicide combining difenoconazole and propiconazole for a broad range of fungal diseases.",
    },
    composition: [
      { ingredient: { ar: "دايفينوكونازول", en: "Difenoconazole" }, amount: "150 g/L" },
      { ingredient: { ar: "بروبيكونازول", en: "Propiconazole" }, amount: "150 g/L" },
    ],
    formulation: "EC 15% + EC 15%",
    origin: { ar: "الصين", en: "China" },
    properties: {
      ar: "مبيد فطري جهازي واسع المدى بخصائص وقائية وعلاجية، لمكافحة أعفان الثمار والتبقعات والأصداء والبياض الدقيقي واللفحات والتفحمات.",
      en: "A broad-spectrum systemic preventive and curative fungicide for fruit rots, leaf spots, rusts, powdery mildew, blights and smuts.",
    },
    modeOfAction: {
      ar: "يثبط المادتان تكوين الإرغوستيرول في أغشية الفطريات، ما يوقف نمو الميسيليوم وتطور المرض.",
      en: "Both active ingredients inhibit ergosterol formation in fungal membranes, stopping mycelial growth and disease development.",
    },
    advantages: [
      { ar: "يمتص سريعًا وينتقل جهازيًا لحماية أجزاء النبات، مع فترة حماية ممتدة.", en: "Rapidly absorbed and transported systemically to protect plant tissues, with extended protection." },
    ],
    usageMinistry: [
      { crop: { ar: "الموالح", en: "Citrus" }, target: { ar: "عفن السرة", en: "Navel-end rot" }, rate: { ar: "40 سم³ / 100 لتر ماء", en: "40 mL / 100 L water" }, phi: { ar: "10 أيام", en: "10 days" } },
    ],
  },
} satisfies Partial<Record<string, Partial<Product>>>;
