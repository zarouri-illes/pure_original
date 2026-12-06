import type { Category, Product, ProductImage, ProductVariant } from "@prisma/client";

export type ProductWithRelations = Product & {
  images: ProductImage[];
  variants: ProductVariant[];
  category: Category | null;
};

export type ActionResult = {
  ok: boolean;
  message: string;
};
