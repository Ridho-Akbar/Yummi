export interface StoreInfo {
  name: string;
  logoUrl: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
}

export interface HeroMetric {
  label: string;
  value: string;
}

export interface HeroPromise {
  title: string;
  detail: string;
}

export interface HeroContent {
  kicker: string;
  tagline: string;
  subtitle: string;
  imageUrl: string;
  imageBadge: string;
  imageCaption: string;
  metrics: HeroMetric[];
  promises: HeroPromise[];
}

export interface WhyChooseItem {
  title: string;
  desc: string;
}

export interface HowToOrderItem {
  title: string;
  desc: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  context: string;
  menu: string;
}

export interface WhatsappConfig {
  url: string;
  floatingEnabled: boolean;
}

export interface FooterContent {
  tagline: string;
  copyright: string;
}

export interface HomepageConfig {
  latestCount: number;
  terlarisCount: number;
  bestSellerCount: number;
}

export interface OrderAccess {
  passwordHash: string;
  updatedAt: string | null;
  updatedBy: string | null;
}

export interface SiteSettings {
  storeInfo: StoreInfo;
  hero: HeroContent;
  whyChoose: WhyChooseItem[];
  howToOrder: HowToOrderItem[];
  testimonials: TestimonialItem[];
  whatsapp: WhatsappConfig;
  footer: FooterContent;
  homepageConfig: HomepageConfig;
  orderAccess: OrderAccess;
}

export const SETTINGS_DEFAULTS: SiteSettings = {
  storeInfo: {
    name: "Yumm!",
    logoUrl: "",
    tagline: "",
    address: "",
    phone: "",
    email: "",
    hours: "",
  },
  hero: {
    kicker: "",
    tagline: "",
    subtitle: "",
    imageUrl: "",
    imageBadge: "",
    imageCaption: "",
    metrics: [],
    promises: [],
  },
  whyChoose: [],
  howToOrder: [],
  testimonials: [],
  whatsapp: {
    url: "",
    floatingEnabled: false,
  },
  footer: {
    tagline: "",
    copyright: "",
  },
  homepageConfig: {
    latestCount: 2,
    terlarisCount: 2,
    bestSellerCount: 2,
  },
  orderAccess: {
    passwordHash: "",
    updatedAt: null,
    updatedBy: null,
  },
};