import type { Category, PesticideSubtype } from "../schema";

export interface LandingStrings {
  siteName: string;
  nav: {
    navigation: string;
    skipLink: string;
    home: string;
    products: string;
    about: string;
    contact: string;
    privacy: string;
    terms: string;
    quote: string;
    language: string;
    openMenu: string;
  };
  quoteDialog: {
    title: string;
    description: string;
    name: string;
    phone: string;
    email: string;
    message: string;
    messagePlaceholder: string;
    product: string;
    productPlaceholder: string;
    packSize: string;
    packSizePlaceholder: string;
    channel: string;
    whatsapp: string;
    emailChannel: string;
    submit: string;
    close: string;
    consentBeforeLink: string;
    privacyLinkLabel: string;
    successTitle: string;
    successText: string;
    requiredNotice: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleLead: string;
    titleWords: string[];
    text: string;
    browse: string;
    quote: string;
    scroll: string;
    imageAlt: string;
  };
  about: {
    eyebrow: string;
    title: string;
    text: string;
    link: string;
    label: string;
  };
  categories: {
    eyebrow: string;
    title: string;
    link: string;
    items: { slug: Category; title: string; description: string }[];
    subtypeLabels: Record<PesticideSubtype, string>;
  };
  featured: {
    eyebrow: string;
    title: string;
    link: string;
  };
  reasons: {
    eyebrow: string;
    title: string;
    items: { number: string; title: string; text: string }[];
  };
  cta: {
    eyebrow: string;
    title: string;
    text: string;
    quote: string;
    whatsapp: string;
  };
  notFound: {
    eyebrow: string;
    title: string;
    text: string;
    home: string;
    products: string;
  };
  error: {
    title: string;
    text: string;
    retry: string;
  };
  footer: {
    note: string;
    links: string;
    categories: string;
    contact: string;
    social: string;
    socialNames: {
      linkedin: string;
      youtube: string;
      facebook: string;
      x: string;
    };
    address: string;
    rights: string;
  };
}
