export type StoreSettings = {
  name: string; currency: string; locale: string; email: string; phone: string; address: string; businessHours: string;
  guestCheckout: boolean; codEnabled: boolean; onlinePaymentsEnabled: boolean; paymentNote: string;
  lowStockThreshold: number; orderNumberPrefix: string; shippingFlatRate: number; freeShippingThreshold: number;
  social: { instagram: string; facebook: string; tiktok: string; whatsapp: string };
  footer: { description: string; shopTitle: string; helpTitle: string; legalTitle: string };
};
export type HomeSettings = {
  hero: { eyebrow: string; title: string; subtitle: string; primaryCta: { label: string; href: string }; secondaryCta: { label: string; href: string }; note: string };
  marquee: string[]; categoriesTitle: string; featuredTitle: string; featuredText: string;
  promo: { enabled: boolean; label: string; title: string; text: string; ctaLabel: string; ctaHref: string };
  storyTitle: string; storyText: string; storyPoints: string[]; storyCta: { label: string; href: string };
  socialTitle: string; socialText: string; newsletterTitle: string; newsletterText: string;
};
export type PageSettings = {
  about: { title: string; intro: string; paragraphs: string[]; values: { title: string; text: string }[] };
  contact: { title: string; intro: string };
  faq: { title: string; intro: string; items: { question: string; answer: string }[] };
  shipping: { title: string; intro: string; sections: { heading: string; body: string }[] };
  privacy: { title: string; intro: string; sections: { heading: string; body: string }[] };
  terms: { title: string; intro: string; sections: { heading: string; body: string }[] };
};

export const defaultStore: StoreSettings = {
  name: "pure_original", currency: "DZD", locale: "en-DZ", email: "hello@pureoriginal.store", phone: "+213 00 00 00 00", address: "Algiers, Algeria", businessHours: "Sat–Thu · 10:00–19:00",
  guestCheckout: true, codEnabled: true, onlinePaymentsEnabled: false, paymentNote: "Cash on delivery is currently available. Online payment will be enabled once a payment provider is connected.",
  lowStockThreshold: 3, orderNumberPrefix: "PO", shippingFlatRate: 800, freeShippingThreshold: 25000,
  social: { instagram: "https://instagram.com", facebook: "https://facebook.com", tiktok: "https://tiktok.com", whatsapp: "https://wa.me" },
  footer: { description: "Curated thrift and vintage clothing. Every piece is pre-worn, washed, and presented like brand new — one-of-one, hand-picked, and made to be worn again.", shopTitle: "SHOP", helpTitle: "HELP", legalTitle: "LEGAL" },
};

export const defaultHome: HomeSettings = {
  hero: { eyebrow: "THRIFT & VINTAGE · ONE OF ONE", title: "FIND YOUR ORIGINAL.", subtitle: "Hand-picked vintage and thrift clothing that's already been worn in and professionally washed — so it feels brand new the moment you put it on. No repeats, no mass production.", primaryCta: { label: "SHOP NOW", href: "/shop" }, secondaryCta: { label: "SHOP NEW ARRIVALS", href: "/collection/new-arrivals" }, note: "New pieces weekly · pre-worn & washed · like new" },
  marquee: ["ONE OF ONE", "HAND-PICKED", "PRE-WORN & WASHED", "LIKE BRAND NEW", "THRIFT & VINTAGE"],
  categoriesTitle: "SHOP BY STYLE", featuredTitle: "THEY DON'T LAST", featuredText: "The most-loved pieces. They land — pre-worn, washed, and feeling brand new — and get claimed fast.",
  promo: { enabled: true, label: "NEW DROPS", title: "FRESH IN ON THE RACK", text: "Fresh pieces land every week. Already worn in, professionally washed, and ready to wear like new. The good ones don't wait around.", ctaLabel: "SHOP NOW", ctaHref: "/collection/new-arrivals" },
  storyTitle: "OLD CLOTHES, NEW LIFE.", storyText: "Every piece in pure_original is chosen by hand — for the quality, the feel, and the story it still has to tell. Each item is already worn in, cleaned, and washed, so it arrives feeling brand new. No mass production. No copies. Just originals.",
  storyPoints: ["One-of-one pieces, hand-picked", "Pre-worn & washed — feels brand new", "Curated drops, not bulk stock", "Thrift over fast fashion"],
  storyCta: { label: "READ OUR STORY", href: "/about" }, socialTitle: "FOLLOW THE RACK", socialText: "Drops, behind-the-rack finds, and pieces before they hit the site.", newsletterTitle: "NEVER MISS A DROP", newsletterText: "Get first dibs on new drops and one-of-one pieces. No spam.",
};

export const defaultPages: PageSettings = {
  about: { title: "THRIFT IS THE ORIGINAL.", intro: "pure_original is a curated thrift and vintage clothing store built around one simple idea: the best pieces already exist — already worn in, washed, and ready to feel brand new.", paragraphs: ["We don't stock racks of random second-hand clothes. We pick the good stuff — the denim that aged right, the tees with real character, the jackets that already have a story, and the everyday basics that still have years left in them. Each piece arrives already worn in, so it feels comfortable from day one.", "Every piece is checked, cleaned, washed, measured, and described honestly before it ships. No fast fashion. No fake hype. Just real clothing that feels brand new, ready to wear with confidence."], values: [{title:"Hand-picked",text:"Every piece is picked by hand, worn in, washed, and checked — never by the kilo."},{title:"Truly original",text:"No trends for the sake of trends. Just real character that already feels like yours."},{title:"One of one",text:"Most pieces are one of one. Once it's gone, it's gone."},{title:"Better for the planet",text:"Giving clothes a second life — cleaned and ready to wear again — is the point."}] },
  contact: { title: "LET'S TALK.", intro: "Got a question about a piece, sizing, or an order? Send a message." },
  faq: { title: "FREQUENTLY ASKED", intro: "Quick answers before you grab your piece.", items: [{question:"Are items really one of one?",answer:"Most pieces are. Our thrift and vintage items are usually single-stock, which is why sizes can be limited. Every piece is pre-worn and washed, so it feels brand new when it arrives."},{question:"How do I know the size?",answer:"Each product page includes measurements and fit notes. Compare them with something you already own for the best fit."},{question:"Can I order without an account?",answer:"Yes. Guest checkout is available. Creating an account lets you track orders and save favourites."},{question:"How do I pay?",answer:"Cash on delivery is available now. Online payment methods can be added later from the admin settings."},{question:"Can I return a vintage item?",answer:"Yes, within 7 days of delivery if it doesn't match the description. Items arrive washed and like new — check the shipping & returns page for details."}] },
  shipping: { title: "SHIPPING & RETURNS", intro: "Simple, clear, no surprises. Every piece ships clean, washed, and ready to wear.", sections: [{heading:"Shipping",body:"Orders are prepared within 1–3 business days. Every piece is washed and checked before dispatch, so it arrives feeling brand new. Delivery time depends on your location. Cash on delivery is available where supported."},{heading:"Returns",body:"You can request a return within 7 days of delivery for items that don't match their description. Items must be returned in the same condition they arrived — clean and unworn beyond trying on."},{heading:"Exchange / refund",body:"Once a return is received and checked, we issue a refund or store credit depending on the case. Contact us before sending anything back."}] },
  privacy: { title: "PRIVACY POLICY", intro: "We only keep the information we need to run your order and support you.", sections: [{heading:"What we collect",body:"When you place an order or contact us, we collect your name, contact details, and delivery information."},{heading:"How we use it",body:"We use your information to process orders, arrange delivery, answer messages, and improve the store."},{heading:"Your data",body:"You can request access, correction, or deletion of your personal data by contacting us."}] },
  terms: { title: "TERMS OF USE", intro: "By using this site, you agree to these terms.", sections: [{heading:"Orders",body:"Orders are confirmed subject to availability. Because most items are one of one, stock can change quickly. Every piece is pre-worn and washed before dispatch and described honestly."},{heading:"Prices",body:"Prices are shown in the store currency. Delivery fees are shown at checkout before you confirm."},{heading:"Use of site",body:"Don't misuse the site, attempt fraud, or interfere with store operations."}] },
};

export async function getStoreSettings() { return defaultStore; }
export async function getHomeSettings() { return defaultHome; }
export async function getPageSettings() { return defaultPages; }
export async function getAllSettings() { return { store: defaultStore, home: defaultHome, pages: defaultPages }; }
export async function saveSetting() { return; }
