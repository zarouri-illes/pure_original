import { prisma } from "@/lib/db";

export type StoreSettings = {
  name: string;
  currency: string;
  locale: string;
  email: string;
  phone: string;
  address: string;
  businessHours: string;
  guestCheckout: boolean;
  codEnabled: boolean;
  onlinePaymentsEnabled: boolean;
  paymentNote: string;
  lowStockThreshold: number;
  orderNumberPrefix: string;
  shippingFlatRate: number;
  freeShippingThreshold: number;
  social: { instagram: string; facebook: string; tiktok: string; whatsapp: string };
  footer: { description: string; shopTitle: string; helpTitle: string; legalTitle: string };
};

export type HomepageSettings = {
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaLabel: string;
    ctaHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
  promo: {
    enabled: boolean;
    label: string;
    title: string;
    text: string;
    ctaLabel: string;
    ctaHref: string;
  };
  newArrivalsTitle: string;
  newArrivalsText: string;
  categoriesTitle: string;
  categoriesText: string;
  featuredTitle: string;
  featuredText: string;
  storyTitle: string;
  storyText: string;
  storyLinkLabel: string;
  socialTitle: string;
  socialText: string;
};

export type PageSettings = {
  about: { title: string; intro: string; paragraphs: string[]; values: { title: string; text: string }[] };
  faq: { question: string; answer: string }[];
  shipping: { title: string; paragraphs: string[] };
  returns: { title: string; paragraphs: string[] };
  privacy: { title: string; paragraphs: string[] };
  terms: { title: string; paragraphs: string[] };
};

export const defaultStore: StoreSettings = {
  name: "pure_original",
  currency: "DZD",
  locale: "fr-DZ",
  email: "hello@pureoriginal.store",
  phone: "+213 00 00 00 00",
  address: "Alger, Algérie",
  businessHours: "Sam–Jeu · 10:00–19:00",
  guestCheckout: true,
  codEnabled: true,
  onlinePaymentsEnabled: false,
  paymentNote:
    "Cash on delivery is currently available. Online payment will be enabled once a payment provider is connected.",
  lowStockThreshold: 3,
  orderNumberPrefix: "PO",
  shippingFlatRate: 800,
  freeShippingThreshold: 25000,
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    tiktok: "https://tiktok.com",
    whatsapp: "https://wa.me",
  },
  footer: {
    description:
      "Curated thrift and vintage clothing. One-of-one pieces, hand-picked and made to be worn again.",
    shopTitle: "CHRI",
    helpTitle: "M3AWNA",
    legalTitle: "L9ANOUN",
  },
};

export const defaultHome: HomepageSettings = {
  hero: {
    eyebrow: "Thrift & vintage · one-of-one pieces",
    title: "FIND YOUR NEXT ORIGINAL.",
    subtitle:
      "Hand-picked vintage and thrift clothing with a past and a future. No repeats, no mass production — just pieces worth keeping.",
    ctaLabel: "SHOP NOW",
    ctaHref: "/shop",
    secondaryLabel: "DISCOVER THE COLLECTION",
    secondaryHref: "/collection/curated-drops",
  },
  promo: {
    enabled: true,
    label: "THE DROP IS LIVE",
    title: "WORN ONCE. LOVED AGAIN.",
    text: "New vintage arrivals land every week. Everything is unique — when it's gone, it's gone.",
    ctaLabel: "SEE NEW ARRIVALS",
    ctaHref: "/shop?sort=newest",
  },
  newArrivalsTitle: "FRESH FROM THE RACK",
  newArrivalsText: "The latest pieces we pulled. First come, first worn.",
  categoriesTitle: "SHOP BY CATEGORY",
  categoriesText: "Find your lane. Every piece is hand-selected.",
  featuredTitle: "CURATED PICKS",
  featuredText: "The pieces we can't stop thinking about.",
  storyTitle: "BUILT DIFFERENT",
  storyText:
    "pure_original is about the thrill of finding something nobody else has. Thrifted, vintage, and chosen with care — clothing with character, not a barcode.",
  storyLinkLabel: "READ OUR STORY",
  socialTitle: "FROM THE FEED",
  socialText: "Follow along for drops, styling, and behind-the-rack finds.",
};

export const defaultPages: PageSettings = {
  about: {
    title: "THRIFT IS THE ORIGINAL.",
    intro:
      "pure_original is a curated thrift and vintage clothing store built around one simple idea: the best pieces already exist.",
    paragraphs: [
      "We source distinctive clothing and give it a second life. Every item is selected for its character — the cut, the print, the wear, the story it already carries.",
      "Our racks are deliberately edited. We would rather offer a small, strong selection than a wall of the same thing. Most pieces are one-of-one, so what you find here is genuinely yours.",
      "This is vintage and streetwear culture without the corporate gloss: raw, playful, a little imperfect, and always wearable.",
    ],
    values: [
      { title: "CURATED, NOT PILED", text: "Every piece earns its place on the rack." },
      { title: "ONE OF ONE", text: "Most items are unique. No restocks, no repeats." },
      { title: "WORN IN, NOT WORN OUT", text: "Condition is described honestly, every time." },
      { title: "MADE TO LAST", text: "Better than disposable. Better for the planet." },
    ],
  },
  faq: [
    {
      question: "Are your items really one-of-one?",
      answer:
        "Most of our vintage pieces are unique. Where we have multiple units, the available quantity is shown clearly on the product page.",
    },
    {
      question: "How do I know the condition of an item?",
      answer:
        "Each product lists a condition grade and any notable flaws in the description. Photos show the actual item you will receive.",
    },
    {
      question: "How do I choose a size?",
      answer:
        "Products that use sizes show a size selector. Where possible we include measurements or fit notes in the description.",
    },
    {
      question: "Can I cancel or change my order?",
      answer:
        "Contact us as soon as possible. We can make changes before your order is dispatched.",
    },
    {
      question: "Do you ship internationally?",
      answer:
        "Shipping options and rates are shown at checkout. Contact us if you need a destination that is not listed.",
    },
  ],
  shipping: {
    title: "SHIPPING & DELIVERY",
    paragraphs: [
      "Shipping costs are calculated at checkout based on the options available for your destination. The final amount is confirmed before you place your order.",
      "Once your order is confirmed, you can follow its status from your account. We will update the status as it moves through preparation and dispatch.",
      "Delivery timeframes depend on your location and the shipping method selected at checkout.",
    ],
  },
  returns: {
    title: "RETURNS & EXCHANGES",
    paragraphs: [
      "Because most items are unique, we ask you to check the description, condition notes, and photos before ordering.",
      "If something is not right, contact us and we will review your request. Please include your order number and photos of the item.",
      "Return eligibility and timeframes are confirmed by our team when you get in touch.",
    ],
  },
  privacy: {
    title: "PRIVACY POLICY",
    paragraphs: [
      "We collect only the information needed to process orders, provide customer support, and operate the store.",
      "We do not sell personal information. Order and contact records are stored securely and access is limited to authorised staff.",
      "You may contact us to request access to or deletion of your personal data.",
    ],
  },
  terms: {
    title: "TERMS & CONDITIONS",
    paragraphs: [
      "Orders are subject to availability. Because many items are one-of-one, an item may sell out before your order is confirmed.",
      "Prices are shown in the store currency and the total due is confirmed at checkout before payment.",
      "By placing an order you agree to these terms. Contact us with any questions.",
    ],
  },
};

function merge<T>(defaults: T, stored: unknown): T {
  if (!stored || typeof stored !== "object" || Array.isArray(stored)) return defaults;
  const result: Record<string, unknown> = { ...(defaults as Record<string, unknown>) };
  for (const [key, value] of Object.entries(stored as Record<string, unknown>)) {
    const current = result[key];
    if (
      value &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      current &&
      typeof current === "object" &&
      !Array.isArray(current)
    ) {
      result[key] = merge(current, value);
    } else if (value !== undefined) {
      result[key] = value;
    }
  }
  return result as T;
}

async function readSetting<T>(key: string, defaults: T): Promise<T> {
  try {
    const row = await prisma.setting.findUnique({ where: { key } });
    return row ? merge(defaults, JSON.parse(row.value)) : defaults;
  } catch {
    return defaults;
  }
}

export async function getSettingValue<T>(key: string, defaults: T): Promise<T> {
  return readSetting(key, defaults);
}

export async function getStoreSettings() {
  return readSetting("store", defaultStore);
}

export async function getHomeSettings() {
  return readSetting("home", defaultHome);
}

export async function getPageSettings() {
  return readSetting("pages", defaultPages);
}

export async function setSetting(key: string, value: unknown, group: string) {
  await prisma.setting.upsert({
    where: { key },
    create: { key, value: JSON.stringify(value), group },
    update: { value: JSON.stringify(value), group },
  });
}
