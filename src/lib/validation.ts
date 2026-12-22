import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Entrez votre nom.").max(80),
  email: z.string().trim().email("Entrez une adresse e-mail valide."),
  password: z.string().min(8, "Utilisez au moins 8 caractères."),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Entrez une adresse e-mail valide."),
  password: z.string().min(1, "Entrez votre mot de passe."),
});

export const checkoutSchema = z.object({
  customerName: z.string().trim().min(2, "Entrez votre nom complet.").max(100),
  customerEmail: z.string().trim().email("Entrez une adresse e-mail valide.").max(160).optional().or(z.literal("")),
  customerPhone: z.string().trim().min(9, "Entrez un numéro de téléphone valide.").max(30).regex(/^[0-9+\s.-]+$/, "Numéro de téléphone invalide."),
  wilaya: z.string().trim().min(2, "Choisissez votre wilaya.").max(80),
  shippingAddress: z.string().trim().min(8, "Entrez votre adresse de livraison complète.").max(300),
  paymentMethod: z.literal("COD"),
  customerNote: z.string().trim().max(500).optional().or(z.literal("")),
  discountCode: z.string().trim().max(40).optional().or(z.literal("")),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        variantId: z.string().nullable().optional(),
        quantity: z.coerce.number().int().min(1).max(20),
      }),
    )
    .min(1, "Votre panier est vide."),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Entrez votre nom.").max(80),
  email: z.string().trim().email("Entrez une adresse e-mail valide."),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  subject: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Dites-nous en un peu plus.").max(2000),
  website: z.string().max(0).optional().or(z.literal("")),
});

export const productSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(2, "Entrez un nom de produit."),
  slug: z.string().trim().min(2).regex(/^[a-z0-9-]+$/, "Utilisez des minuscules, des chiffres et des tirets."),
  description: z.string().trim().min(10, "La description doit contenir au moins 10 caractères."),
  category: z.string().trim().optional().or(z.literal("")),
  price: z.coerce.number().int().min(0, "Le prix doit être positif."),
  compareAtPrice: z.union([z.coerce.number().int().min(0), z.literal("")]).optional(),
  condition: z.string().min(1, "Choisissez un état."),
  brand: z.string().trim().max(80).optional().or(z.literal("")),
  color: z.string().trim().max(60).optional().or(z.literal("")),
  material: z.string().trim().max(120).optional().or(z.literal("")),
  measurements: z.string().trim().max(300).optional().or(z.literal("")),
  era: z.string().trim().max(80).optional().or(z.literal("")),
  careNotes: z.string().trim().max(500).optional().or(z.literal("")),
  singleSize: z.string().trim().max(40).optional().or(z.literal("")),
  sizes: z.string().trim().max(300).optional().or(z.literal("")),
  tags: z.string().trim().max(300).optional().or(z.literal("")),
  status: z.enum(["DRAFT", "PUBLISHED", "HIDDEN", "ARCHIVED"]),
  featured: z.boolean().optional().default(false),
  sizeMode: z.enum(["NONE", "SINGLE", "MULTIPLE"]),
  stockQuantity: z.coerce.number().int().min(0),
  sku: z.string().trim().max(80).optional().or(z.literal("")),
  lowStockThreshold: z.coerce.number().int().min(0).optional(),
  images: z.array(z.string().trim().min(1)).optional(),
  variants: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(40),
        stockQuantity: z.coerce.number().int().min(0),
      }),
    )
    .max(40)
    .optional(),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2),
  slug: z.string().trim().min(2).regex(/^[a-z0-9-]+$/),
  description: z.string().trim().max(500).optional().or(z.literal("")),
  imageUrl: z.string().trim().max(300).optional().or(z.literal("")),
  sortOrder: z.coerce.number().int().optional(),
  isActive: z.boolean(),
});

export const collectionSchema = z.object({
  name: z.string().trim().min(2),
  slug: z.string().trim().min(2).regex(/^[a-z0-9-]+$/),
  description: z.string().trim().max(500).optional().or(z.literal("")),
  imageUrl: z.string().trim().max(300).optional().or(z.literal("")),
  sortOrder: z.coerce.number().int().optional(),
  isActive: z.boolean(),
  productIds: z.array(z.string()).optional(),
});

export const discountSchema = z.object({
  code: z.string().trim().min(3).max(30).regex(/^[A-Za-z0-9_-]+$/),
  description: z.string().trim().max(200).optional().or(z.literal("")),
  type: z.enum(["PERCENTAGE", "FIXED"]),
  value: z.coerce.number().int().min(1),
  minimumOrderValue: z.coerce.number().int().min(0).optional(),
  usageLimit: z.coerce.number().int().min(1).optional().or(z.literal("")),
  startsAt: z.string().optional().or(z.literal("")),
  expiresAt: z.string().optional().or(z.literal("")),
  isActive: z.boolean(),
});

export function fieldErrors(error: z.ZodError) {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "form";
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}

const linkSchema = z.object({
  label: z.string().trim().min(1, "Le texte du bouton est obligatoire.").max(60),
  href: z.string().trim().min(1, "Le lien du bouton est obligatoire.").max(300),
});

export const storeSettingsSchema = z.object({
  name: z.string().trim().min(2, "Le nom de la boutique est obligatoire.").max(80),
  currency: z.string().trim().min(1).max(8),
  locale: z.string().trim().min(2).max(12),
  email: z.string().trim().email("Entrez une adresse e-mail valide."),
  phone: z.string().trim().min(4, "Entrez un numéro de téléphone.").max(40),
  address: z.string().trim().min(2, "Entrez une adresse.").max(160),
  businessHours: z.string().trim().max(120),
  guestCheckout: z.boolean(),
  codEnabled: z.boolean(),
  onlinePaymentsEnabled: z.boolean(),
  paymentNote: z.string().trim().max(600),
  lowStockThreshold: z.coerce.number().int().min(0).max(10000),
  orderNumberPrefix: z.string().trim().min(1).max(10),
  shippingFlatRate: z.coerce.number().int().min(0),
  freeShippingThreshold: z.coerce.number().int().min(0),
  social: z.object({
    instagram: z.string().trim().max(300),
    facebook: z.string().trim().max(300),
    tiktok: z.string().trim().max(300),
    whatsapp: z.string().trim().max(300),
  }),
  footer: z.object({
    description: z.string().trim().max(400),
    shopTitle: z.string().trim().max(40),
    helpTitle: z.string().trim().max(40),
    legalTitle: z.string().trim().max(40),
  }),
});

export const homeSettingsSchema = z.object({
  hero: z.object({
    eyebrow: z.string().trim().max(120),
    title: z.string().trim().min(2, "Le titre principal est obligatoire.").max(120),
    subtitle: z.string().trim().min(2, "Le sous-titre est obligatoire.").max(400),
    primaryCta: linkSchema,
    secondaryCta: linkSchema,
    note: z.string().trim().max(240),
  }),
  marquee: z.array(z.string().trim().min(1).max(60)).max(20),
  categoriesTitle: z.string().trim().min(2).max(120),
  featuredTitle: z.string().trim().min(2).max(120),
  featuredText: z.string().trim().max(500),
  promo: z.object({
    enabled: z.boolean(),
    label: z.string().trim().max(60),
    title: z.string().trim().max(120),
    text: z.string().trim().max(500),
    ctaLabel: z.string().trim().max(60),
    ctaHref: z.string().trim().max(300),
  }),
  storyTitle: z.string().trim().min(2).max(160),
  storyText: z.string().trim().max(800),
  storyPoints: z.array(z.string().trim().min(1).max(120)).max(10),
  storyCta: linkSchema,
  socialTitle: z.string().trim().max(120),
  socialText: z.string().trim().max(500),
  newsletterTitle: z.string().trim().max(120),
  newsletterText: z.string().trim().max(500),
});
