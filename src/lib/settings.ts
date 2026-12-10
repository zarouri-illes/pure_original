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
  name: "pure_original", currency: "DZD", locale: "fr-DZ", email: "hello@pureoriginal.store", phone: "+213 00 00 00 00", address: "Alger, Algérie", businessHours: "Sam–Jeu · 10:00–19:00",
  guestCheckout: true, codEnabled: true, onlinePaymentsEnabled: false, paymentNote: "Cash on delivery is currently available. Online payment will be enabled once a payment provider is connected.",
  lowStockThreshold: 3, orderNumberPrefix: "PO", shippingFlatRate: 800, freeShippingThreshold: 25000,
  social: { instagram: "https://instagram.com", facebook: "https://facebook.com", tiktok: "https://tiktok.com", whatsapp: "https://wa.me" },
  footer: { description: "Curated thrift and vintage clothing. One-of-one pieces, hand-picked and made to be worn again.", shopTitle: "CHRI", helpTitle: "M3AWNA", legalTitle: "L9ANOUN" },
};

export const defaultHome: HomeSettings = {
  hero: { eyebrow: "FRIP & VINTAGE · 9AT3A WA7DA", title: "L9A L'ORIGINAL T3EK.", subtitle: "Hand-picked vintage and thrift clothing with a past and a future. No repeats, no mass production — just real pieces worth wearing.", primaryCta: { label: "CHRI DORKA", href: "/shop" }, secondaryCta: { label: "CHOUF L'JDED", href: "/collection/new-arrivals" }, note: "New pieces weekly · hand-picked only" },
  marquee: ["9AT3A WA7DA", "MKHAYRA B L3AQL", "FRIP & VINTAGE", "MATFOUTCH", "LBSSEH, 3AWED LBSSEH"],
  categoriesTitle: "CHRI 3LA 7SAB L'STYLE", featuredTitle: "MA YB9AWCH BZAF", featuredText: "The pieces with the most love. They land, they get claimed.",
  promo: { enabled: true, label: "DROPS JDED", title: "DOKHLA JDIDA F EL RACK", text: "Fresh pieces land every week. The good ones don't wait around.", ctaLabel: "CHOUF DORKA", ctaHref: "/collection/new-arrivals" },
  storyTitle: "L'7WAYJ L'9DOMA 3ANDHOM 7KAYA.", storyText: "Every piece in pure_original is chosen by hand — for the quality, the feel, and the story it still has to tell. No mass production. No copies. Just originals.",
  storyPoints: ["One-of-one pieces, hand-picked", "Curated drops, not bulk stock", "Thrift over fast fashion"],
  storyCta: { label: "3RAFNA KTER", href: "/about" }, socialTitle: "7NA 3LA INSTA", socialText: "Drops, behind-the-rack finds, and pieces before they hit the site.", newsletterTitle: "MATFOUTCH WALO", newsletterText: "Get first dibs on new drops and one-of-one pieces. No spam.",
};

export const defaultPages: PageSettings = {
  about: { title: "EL FRIP HOWA L'ORIGINAL.", intro: "pure_original is a curated thrift and vintage clothing store built around one simple idea: the best pieces already exist.", paragraphs: ["We don't stock racks of random second-hand clothes. We pick the good stuff — the denim that aged right, the tees with real character, the jackets that already have a story, and the everyday basics that still have years left in them.", "Every piece is checked, cleaned, measured, and described honestly. No fast fashion. No fake hype. Just real clothing you can wear with confidence."], values: [{title:"Mkhayerin b l3aql",text:"Every piece is picked by hand, not by the kilo."},{title:"Original b se7",text:"No trends for the sake of trends. Just real character."},{title:"Wa7da b sif",text:"Most pieces are one of one. Once it's gone, it's gone."},{title:"A7san lel bled",text:"Giving clothes a second life is the point."}] },
  contact: { title: "HEDER M3ANA.", intro: "Got a question about a piece, sizing, or an order? Send a message." },
  faq: { title: "SO2ALAT YET3AWDO.", intro: "Quick answers before you grab your piece.", items: [{question:"Are items one of one?",answer:"Most pieces are. Our thrift and vintage items are usually single-stock, which is why sizes can be limited."},{question:"How do I know the size?",answer:"Each product page includes measurements and fit notes. Compare them with something you already own for the best fit."},{question:"Can I order without an account?",answer:"Yes. Guest checkout is available. Creating an account lets you track orders and save favourites."},{question:"How do I pay?",answer:"Cash on delivery is available now. Online payment methods can be added later from the admin settings."},{question:"Can I return a vintage item?",answer:"Yes, within 7 days of delivery if it doesn't match the description. Check the shipping & returns page for details."}] },
  shipping: { title: "LIVRAISON W RETOUR", intro: "Simple, clear, no surprises.", sections: [{heading:"Livraison",body:"Orders are prepared within 1–3 business days. Delivery time depends on your location. Cash on delivery is available where supported."},{heading:"Retour",body:"You can request a return within 7 days of delivery for items that don't match their description. Items must be returned in the same condition."},{heading:"Beddel / Remboursement",body:"Once a return is received and checked, we issue a refund or store credit depending on the case. Contact us before sending anything back."}] },
  privacy: { title: "POLITIQUE DE CONFIDENTIALITÉ", intro: "We only keep the information we need to run your order and support you.", sections: [{heading:"What we collect",body:"When you place an order or contact us, we collect your name, contact details, and delivery information."},{heading:"How we use it",body:"We use your information to process orders, arrange delivery, answer messages, and improve the store."},{heading:"Your data",body:"You can request access, correction, or deletion of your personal data by contacting us."}] },
  terms: { title: "CONDITIONS D'UTILISATION", intro: "By using this site, you agree to these terms.", sections: [{heading:"Orders",body:"Orders are confirmed subject to availability. Because most items are one of one, stock can change quickly."},{heading:"Prices",body:"Prices are shown in the store currency. Delivery fees are shown at checkout before you confirm."},{heading:"Use of site",body:"Don't misuse the site, attempt fraud, or interfere with store operations."}] },
};

export async function getStoreSettings() { return defaultStore; }
export async function getHomeSettings() { return defaultHome; }
export async function getPageSettings() { return defaultPages; }
export async function getAllSettings() { return { store: defaultStore, home: defaultHome, pages: defaultPages }; }
export async function saveSetting() { return; }
