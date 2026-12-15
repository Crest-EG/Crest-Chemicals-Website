import type { Category, PesticideSubtype } from "../schema";

export interface ProductStrings {
  catalog: {
    title: string;
    description: string;
    all: string;
    productCount: string;
    filtersLabel: string;
    empty: string;
    shelfLabel: string;
    openProduct: string;
    close: string;
    previous: string;
    next: string;
    viewAll: string;
    categories: Record<Category, string>;
    categoryDescriptions: Record<Category, string>;
    subtypes: Record<PesticideSubtype, string>;
    subtypeDescriptions: Record<PesticideSubtype, string>;
  };
  detail: {
    breadcrumb: string;
    back: string;
    productCode: string;
    requestQuote: string;
    technicalSheet: string;
    technicalSupport: string;
    related: string;
    dataPanelTitle: string;
    facts: {
      brand: string;
      classification: string;
      formulation: string;
      packaging: string;
      origin: string;
    };
    sections: {
      summary: string;
      composition: string;
      formulation: string;
      properties: string;
      modeOfAction: string;
      advantages: string;
      mixingCompatibility: string;
      ministryUsage: string;
      globalUsage: string;
      applicationRates: string;
      packaging: string;
      origin: string;
    };
    table: {
      crop: string;
      target: string;
      rate: string;
      phi: string;
      size: string;
    };
  };
}

export const productStrings = {
  ar: {
    catalog: {
      title: "منتجات كرست",
      description: "تصفّح منتجات كرست الزراعية واختر الفئة المناسبة لاحتياجك.",
      all: "كل المنتجات",
      productCount: "منتج",
      filtersLabel: "تصفية المنتجات",
      empty: "لا توجد منتجات في هذه الفئة حاليًا.",
      shelfLabel: "رف المنتج",
      openProduct: "عرض تفاصيل المنتج",
      close: "إغلاق التفاصيل",
      previous: "المنتج السابق",
      next: "المنتج التالي",
      viewAll: "عرض جميع المنتجات",
      categories: {
        pesticides: "المبيدات",
        "growth-regulators": "منظمات النمو",
        fertilizers: "الأسمدة",
        "salinity-treatments": "معالجات الملوحة",
      },
      categoryDescriptions: {
        pesticides: "تصفّح مبيدات كرست الزراعية حسب المجموعة.",
        "growth-regulators": "تعرّف على منظمات النمو المتاحة من كرست.",
        fertilizers: "استكشف مجموعة الأسمدة الزراعية من كرست.",
        "salinity-treatments": "اطّلع على منتجات كرست لمعالجة الملوحة.",
      },
      subtypes: {
        nematicides: "المبيدات النيماتودية",
        fungicides: "المبيدات الفطرية",
        insecticides: "المبيدات الحشرية",
        acaricides: "المبيدات الأكاروسية",
        herbicides: "مبيدات الحشائش",
      },
      subtypeDescriptions: {
        nematicides: "تصفّح منتجات كرست من المبيدات النيماتودية.",
        fungicides: "تصفّح منتجات كرست من المبيدات الفطرية.",
        insecticides: "تصفّح منتجات كرست من المبيدات الحشرية.",
        acaricides: "تصفّح منتجات كرست من المبيدات الأكاروسية.",
        herbicides: "تصفّح منتجات كرست من مبيدات الحشائش.",
      },
    },
    detail: {
      breadcrumb: "المنتجات",
      back: "العودة للمنتجات",
      productCode: "كود المنتج",
      requestQuote: "اطلب عرض سعر",
      technicalSheet: "النشرة الفنية",
      technicalSupport: "الدعم الفني",
      related: "منتجات ذات صلة",
      dataPanelTitle: "مواصفات وتوصيات المنتج",
      facts: {
        brand: "العلامة التجارية",
        classification: "التصنيف",
        formulation: "التركيبة",
        packaging: "العبوة",
        origin: "بلد المنشأ",
      },
      sections: {
        summary: "نبذة عن المنتج",
        composition: "التركيب",
        formulation: "التركيبة",
        properties: "الخواص",
        modeOfAction: "طريقة التأثير",
        advantages: "المميزات",
        mixingCompatibility: "التوافق عند الخلط",
        ministryUsage: "توصيات وزارة الزراعة",
        globalUsage: "بعض التوصيات العالمية للمادة الفعالة",
        applicationRates: "معدلات الاستخدام",
        packaging: "العبوات",
        origin: "بلد المنشأ",
      },
      table: {
        crop: "المحصول",
        target: "الآفة أو الهدف",
        rate: "معدل الاستخدام",
        phi: "فترة ما قبل الحصاد",
        size: "الحجم",
      },
    },
  },
  en: {
    catalog: {
      title: "Crest Products",
      description: "Explore Crest agricultural products and choose a category.",
      all: "All products",
      productCount: "products",
      filtersLabel: "Filter products",
      empty: "There are no products in this category yet.",
      shelfLabel: "Product shelf",
      openProduct: "View product details",
      close: "Close product details",
      previous: "Previous product",
      next: "Next product",
      viewAll: "View all products",
      categories: {
        pesticides: "Pesticides",
        "growth-regulators": "Growth Regulators",
        fertilizers: "Fertilizers",
        "salinity-treatments": "Salinity Treatments",
      },
      categoryDescriptions: {
        pesticides: "Browse Crest pesticides by product group.",
        "growth-regulators": "Explore available plant growth regulators from Crest.",
        fertilizers: "Explore the agricultural fertilizers available from Crest.",
        "salinity-treatments": "View Crest products for soil salinity treatment.",
      },
      subtypes: {
        nematicides: "Nematicides",
        fungicides: "Fungicides",
        insecticides: "Insecticides",
        acaricides: "Acaricides",
        herbicides: "Herbicides",
      },
      subtypeDescriptions: {
        nematicides: "Browse Crest nematicide products.",
        fungicides: "Browse Crest fungicide products.",
        insecticides: "Browse Crest insecticide products.",
        acaricides: "Browse Crest acaricide products.",
        herbicides: "Browse Crest herbicide products.",
      },
    },
    detail: {
      breadcrumb: "Products",
      back: "Back to products",
      productCode: "Product code",
      requestQuote: "Request a quotation",
      technicalSheet: "Technical sheet",
      technicalSupport: "Technical support",
      related: "Related products",
      dataPanelTitle: "Product specifications & recommendations",
      facts: {
        brand: "Brand",
        classification: "Classification",
        formulation: "Formulation",
        packaging: "Packaging",
        origin: "Country of origin",
      },
      sections: {
        summary: "About this product",
        composition: "Composition",
        formulation: "Formulation",
        properties: "Properties",
        modeOfAction: "Mode of action",
        advantages: "Advantages",
        mixingCompatibility: "Mixing compatibility",
        ministryUsage: "Ministry of Agriculture recommendations",
        globalUsage: "Global recommendations for the active ingredient",
        applicationRates: "Application rates",
        packaging: "Packaging",
        origin: "Country of origin",
      },
      table: {
        crop: "Crop",
        target: "Pest or target",
        rate: "Application rate",
        phi: "Pre-harvest interval",
        size: "Size",
      },
    },
  },
} satisfies Record<"ar" | "en", ProductStrings>;
