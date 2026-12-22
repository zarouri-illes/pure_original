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
  guestCheckout: true, codEnabled: true, onlinePaymentsEnabled: false, paymentNote: "Le paiement à la livraison est actuellement disponible. Le paiement en ligne sera activé dès qu'un prestataire de paiement sera connecté.",
  lowStockThreshold: 3, orderNumberPrefix: "PO", shippingFlatRate: 800, freeShippingThreshold: 25000,
  social: { instagram: "https://instagram.com", facebook: "https://facebook.com", tiktok: "https://tiktok.com", whatsapp: "https://wa.me" },
  footer: { description: "Vêtements frip et vintage sélectionnés à la main. Des pièces uniques, choisies avec soin et faites pour être portées à nouveau.", shopTitle: "BOUTIQUE", helpTitle: "AIDE", legalTitle: "LÉGAL" },
};

export const defaultHome: HomeSettings = {
  hero: { eyebrow: "FRIP & VINTAGE · CHAQUE PIÈCE EST UNIQUE", title: "TROUVE TON ORIGINAL.", subtitle: "Vêtements vintage et frip sélectionnés à la main, avec un passé et un avenir. Pas de séries, pas de production de masse — juste de vraies pièces qui valent la peine d'être portées.", primaryCta: { label: "ACHETER MAINTENANT", href: "/catalogue" }, secondaryCta: { label: "VOIR LES NOUVEAUTÉS", href: "/collection/new-arrivals" }, note: "Nouvelles pièces chaque semaine · sélection à la main uniquement" },
  marquee: ["CHAQUE PIÈCE EST UNIQUE", "CHOISI AVEC SOIN", "FRIP & VINTAGE", "NE RATE RIEN", "PORTE-LE, GARDE-LE, TRANSMETS-LE"],
  categoriesTitle: "CHOISIS TON STYLE", featuredTitle: "LES PLUS CONVOITÉES", featuredText: "Les pièces les plus aimées. Elles arrivent, et elles sont tout de suite adoptées.",
  promo: { enabled: true, label: "NOUVEAUTÉS", title: "DU NOUVEAU DANS LE RACK", text: "De nouvelles pièces arrivent chaque semaine. Les meilleures ne restent pas longtemps.", ctaLabel: "VOIR MAINTENANT", ctaHref: "/collection/new-arrivals" },
  storyTitle: "LES VIEUX VÊTEMENTS ONT UNE HISTOIRE.", storyText: "Chaque pièce chez pure_original est choisie à la main — pour la qualité, le toucher et l'histoire qu'elle a encore à raconter. Pas de production de masse. Pas de copies. Juste des originaux.",
  storyPoints: ["Pièces uniques, choisies à la main", "Des sélections soignées, pas du stock en gros", "Le frip plutôt que la fast fashion"],
  storyCta: { label: "EN SAVOIR PLUS", href: "/catalogue" }, socialTitle: "SUIS-NOUS SUR INSTA", socialText: "Nouveautés, trouvailles dans les coulisses du rack et pièces avant leur mise en ligne.", newsletterTitle: "NE RATE RIEN", newsletterText: "Sois le premier à découvrir les nouvelles pièces uniques. Pas de spam.",
};

export const defaultPages: PageSettings = {
  about: { title: "LE FRIP, C'EST L'ORIGINAL.", intro: "pure_original est une boutique de frip et de vintage sélectionnés à la main, construite autour d'une idée simple : les meilleures pièces existent déjà.", paragraphs: ["Nous ne stockons pas des racks de vêtements d'occasion au hasard. Nous choisissons les bonnes pièces — le denim qui a bien vieilli, les t-shirts au vrai caractère, les vestes qui ont déjà une histoire, et les basiques du quotidien qui ont encore de belles années devant eux.", "Chaque pièce est vérifiée, nettoyée, mesurée et décrite honnêtement. Pas de fast fashion. Pas de faux battage. Juste de vrais vêtements que tu peux porter avec confiance."], values: [{title:"Choisi avec soin",text:"Chaque pièce est sélectionnée à la main, pas au kilo."},{title:"Original pour de vrai",text:"Pas de tendances pour le simple plaisir d'en suivre. Juste un vrai caractère."},{title:"Unique en son genre",text:"La plupart des pièces sont uniques. Une fois partie, elle ne revient pas."},{title:"Meilleur pour la planète",text:"Donner une seconde vie aux vêtements, c'est tout l'intérêt."}] },
  contact: { title: "VIENS NOUS PARLER.", intro: "Une question sur une pièce, une taille ou une commande ? Envoie-nous un message." },
  faq: { title: "QUESTIONS FRÉQUENTES.", intro: "Des réponses rapides avant de choisir ta pièce.", items: [{question:"Les articles sont-ils uniques ?",answer:"La plupart le sont. Nos pièces de frip et de vintage sont généralement en stock unique, c'est pourquoi les tailles peuvent être limitées."},{question:"Comment connaître la taille ?",answer:"Chaque page produit indique les mesures et des notes sur la coupe. Compare-les avec un vêtement que tu possèdes déjà pour trouver la meilleure taille."},{question:"Puis-je commander sans compte ?",answer:"Oui. L'achat en invité est disponible. Créer un compte permet de suivre tes commandes et d'enregistrer tes favoris."},{question:"Comment payer ?",answer:"Le paiement à la livraison est disponible dès maintenant. Les moyens de paiement en ligne pourront être ajoutés plus tard depuis les paramètres d'administration."},{question:"Puis-je retourner un article vintage ?",answer:"Oui, sous 7 jours après la livraison s'il ne correspond pas à la description. Consulte la page livraison et retours pour plus de détails."}] },
  shipping: { title: "LIVRAISON & RETOURS", intro: "Simple, clair, sans surprise.", sections: [{heading:"Livraison",body:"Les commandes sont préparées sous 1 à 3 jours ouvrables. Le délai de livraison dépend de votre localisation. Le paiement à la livraison est disponible là où il est pris en charge."},{heading:"Retours",body:"Vous pouvez demander un retour sous 7 jours après la livraison pour les articles qui ne correspondent pas à leur description. Les articles doivent être retournés dans le même état."},{heading:"Échange / Remboursement",body:"Une fois le retour reçu et vérifié, nous procédons à un remboursement ou à un avoir selon le cas. Contactez-nous avant tout envoi."}] },
  privacy: { title: "POLITIQUE DE CONFIDENTIALITÉ", intro: "Nous ne conservons que les informations nécessaires pour traiter votre commande et vous accompagner.", sections: [{heading:"Ce que nous collectons",body:"Lorsque vous passez une commande ou nous contactez, nous collectons votre nom, vos coordonnées et vos informations de livraison."},{heading:"Comment nous les utilisons",body:"Nous utilisons vos informations pour traiter les commandes, organiser la livraison, répondre aux messages et améliorer la boutique."},{heading:"Vos données",body:"Vous pouvez demander l'accès, la correction ou la suppression de vos données personnelles en nous contactant."}] },
  terms: { title: "CONDITIONS D'UTILISATION", intro: "En utilisant ce site, vous acceptez ces conditions.", sections: [{heading:"Commandes",body:"Les commandes sont confirmées sous réserve de disponibilité. La plupart des articles étant uniques, le stock peut évoluer rapidement."},{heading:"Prix",body:"Les prix sont affichés dans la devise de la boutique. Les frais de livraison sont indiqués au moment du paiement avant confirmation."},{heading:"Utilisation du site",body:"N'utilisez pas le site de manière abusive, ne tentez pas de fraude et n'entravez pas le fonctionnement de la boutique."}] },
};

export async function getStoreSettings() { return defaultStore; }
export async function getHomeSettings() { return defaultHome; }
export async function getPageSettings() { return defaultPages; }
export async function getAllSettings() { return { store: defaultStore, home: defaultHome, pages: defaultPages }; }
export async function saveSetting() { return; }
