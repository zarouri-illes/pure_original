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

export const CATEGORIES = [
  { slug: "jackets", label: "Vestes" },
  { slug: "puffer-jackets", label: "Doudounes" },
  { slug: "softshells", label: "Softshells" },
  { slug: "knitwear", label: "Pulls & mailles" },
  { slug: "accessories", label: "Accessoires" },
] as const;

export const CONDITION_LABELS: Record<string, string> = {
  LIKE_NEW: "Comme neuf",
  GOOD: "Bon état",
  VINTAGE: "Vintage",
};

export const BRANDS = [
  "The North Face",
  "Columbia",
  "Nike",
  "Napapijri",
  "Jack Wolfskin",
  "Carhartt",
  "Kappa",
  "Adidas",
  "Lyle & Scott",
  "Timberland",
  "Vans",
  "Puma",
] as const;

export const LOW_STOCK_DEFAULT = 3;

export const WILAYAS = [
  "01 - Adrar", "02 - Chlef", "03 - Laghouat", "04 - Oum El Bouaghi", "05 - Batna",
  "06 - Béjaïa", "07 - Biskra", "08 - Béchar", "09 - Blida", "10 - Bouira",
  "11 - Tamanrasset", "12 - Tébessa", "13 - Tlemcen", "14 - Tiaret", "15 - Tizi Ouzou",
  "16 - Alger", "17 - Djelfa", "18 - Jijel", "19 - Sétif", "20 - Saïda",
  "21 - Skikda", "22 - Sidi Bel Abbès", "23 - Annaba", "24 - Guelma", "25 - Constantine",
  "26 - Médéa", "27 - Mostaganem", "28 - M'Sila", "29 - Mascara", "30 - Ouargla",
  "31 - Oran", "32 - El Bayadh", "33 - Illizi", "34 - Bordj Bou Arreridj", "35 - Boumerdès",
  "36 - El Tarf", "37 - Tindouf", "38 - Tissemsilt", "39 - El Oued", "40 - Khenchela",
  "41 - Souk Ahras", "42 - Tipaza", "43 - Mila", "44 - Aïn Defla", "45 - Naâma",
  "46 - Aïn Témouchent", "47 - Ghardaïa", "48 - Relizane", "49 - Timimoun", "50 - Bordj Badji Mokhtar",
  "51 - Ouled Djellal", "52 - Béni Abbès", "53 - In Salah", "54 - In Guezzam", "55 - Touggourt",
  "56 - Djanet", "57 - El M'Ghair", "58 - El Meniaa",
] as const;
