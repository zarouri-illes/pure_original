export const ROLES = {
  OWNER: "OWNER",
  MANAGER: "MANAGER",
  STAFF: "STAFF",
  CUSTOMER: "CUSTOMER",
} as const;

export const ADMIN_ROLES = ["OWNER", "MANAGER", "STAFF"] as const;

export const PRODUCT_STATUSES = ["DRAFT", "PUBLISHED", "ARCHIVED"] as const;

export const ORDER_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "READY",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
  "RETURNED",
] as const;

export const ACTIVE_ORDER_STATUSES = ORDER_STATUSES.filter(
  (status) => status !== "CANCELLED" && status !== "RETURNED",
);

export const PAYMENT_STATUSES = ["PENDING", "PAID", "FAILED", "REFUNDED"] as const;

export const SIZE_MODES = ["NONE", "SINGLE", "MULTIPLE"] as const;

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "TAILLE UNIQUE"] as const;

export const CONDITIONS = [
  "Neuf avec étiquette",
  "Excellent",
  "Très bon",
  "Bon",
  "Correct / usé",
] as const;

export const STATUS_LABELS: Record<string, string> = {
  PENDING: "En attente de confirmation",
  CONFIRMED: "Confirmée",
  PROCESSING: "En préparation",
  READY: "Prête / expédiée",
  SHIPPED: "Expédiée / en cours de livraison",
  DELIVERED: "Livrée",
  CANCELLED: "Annulée",
  RETURNED: "Retournée / remboursée",
};

export const PAYMENT_LABELS: Record<string, string> = {
  COD: "Paiement à la livraison",
  ONLINE: "Paiement en ligne",
  BANK_TRANSFER: "Virement bancaire",
};

export const ALLOWED_TRANSITIONS: Record<string, string[]> = {
  PENDING: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["PROCESSING", "CANCELLED"],
  PROCESSING: ["READY", "CANCELLED"],
  READY: ["SHIPPED", "CANCELLED"],
  SHIPPED: ["DELIVERED", "RETURNED"],
  DELIVERED: ["RETURNED"],
  CANCELLED: [],
  RETURNED: [],
};

export const LOW_STOCK_DEFAULT = 3;
