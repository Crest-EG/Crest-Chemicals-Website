export type Bilingual = { ar: string; en: string };

export type Trial = {
  id: string;
  youtubeId: string;
  title: Bilingual;
  crop: Bilingual;
  product?: string;
  result: Bilingual;
  preview?: string;
};

export const trials: Trial[] = [];
