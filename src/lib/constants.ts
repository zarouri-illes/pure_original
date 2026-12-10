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

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "ONE SIZE"] as const;

export const CONDITIONS = [
  "Like new (pre-worn & washed)",
  "Excellent (pre-worn & washed)",
  "Very good (pre-worn & washed)",
  "Good (pre-worn & washed)",
  "Fair / worn-in",
] as const;

export const STATUS_LABELS: Record<string, string> = {
  PENDING: "Pending confirmation",
  CONFIRMED: "Confirmed",
  PROCESSING: "Processing",
  READY: "Ready / dispatched",
  SHIPPED: "Shipped / out for delivery",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
  RETURNED: "Returned / refunded",
};

export const PAYMENT_LABELS: Record<string, string> = {
  COD: "Cash on delivery",
  ONLINE: "Online payment",
  BANK_TRANSFER: "Bank transfer",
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
