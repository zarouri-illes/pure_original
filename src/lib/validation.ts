import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80),
  email: z.string().trim().email("Enter a valid email."),
  password: z.string().min(8, "Use at least 8 characters."),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email."),
  password: z.string().min(1, "Enter your password."),
});

export const checkoutSchema = z.object({
  customerName: z.string().trim().min(2, "Enter your full name.").max(100),
  customerEmail: z.string().trim().email("Enter a valid email."),
  customerPhone: z.string().trim().min(6, "Enter a valid phone number.").max(30),
  shippingAddress: z.string().trim().min(8, "Enter your full delivery address.").max(300),
  paymentMethod: z.string().min(1),
  customerNote: z.string().trim().max(500).optional().or(z.literal("")),
  discountCode: z.string().trim().max(40).optional().or(z.literal("")),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  subject: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Tell us a little more.").max(2000),
  website: z.string().max(0).optional().or(z.literal("")),
});

export const productSchema = z.object({
  name: z.string().trim().min(2),
  slug: z.string().trim().min(2).regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers and hyphens."),
  description: z.string().trim().min(10),
  price: z.coerce.number().int().min(0),
  compareAtPrice: z.coerce.number().int().min(0).optional().or(z.literal("")),
  condition: z.string().min(1),
  brand: z.string().trim().max(80).optional().or(z.literal("")),
  color: z.string().trim().max(60).optional().or(z.literal("")),
  style: z.string().trim().max(60).optional().or(z.literal("")),
  tags: z.string().trim().max(300).optional().or(z.literal("")),
  categoryId: z.string().optional().or(z.literal("")),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]),
  featured: z.boolean(),
  sizeMode: z.enum(["NONE", "SINGLE", "MULTIPLE"]),
  stockQuantity: z.coerce.number().int().min(0),
  sku: z.string().trim().max(80).optional().or(z.literal("")),
  seoTitle: z.string().trim().max(120).optional().or(z.literal("")),
  seoDescription: z.string().trim().max(250).optional().or(z.literal("")),
  lowStockThreshold: z.coerce.number().int().min(0).optional(),
  variants: z
    .array(
      z.object({
        id: z.string().optional(),
        name: z.string().trim().min(1),
        stockQuantity: z.coerce.number().int().min(0),
        priceOverride: z.coerce.number().int().min(0).optional().or(z.literal("")),
        sku: z.string().trim().max(80).optional().or(z.literal("")),
      }),
    )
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
