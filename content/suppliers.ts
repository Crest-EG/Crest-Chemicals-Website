export type Supplier = {
  id: string;
  name: { ar: string; en: string };
  country: { ar: string; en: string };
  logo: string;
  url?: string;
};

export const suppliers: Supplier[] = [];
