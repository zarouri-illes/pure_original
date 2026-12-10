export type CartLine = {
  id: string; productId: string; productName: string; productSlug: string; image: string; variantName: string | null;
  quantity: number; unitPrice: number; lineTotal: number; stock: number; available: boolean;
};
