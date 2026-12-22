import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function formatMoney(cents: number, currency = "DZD") {
  const value = (cents / 100).toLocaleString("fr-DZ", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  const symbols: Record<string, string> = {
    DZD: "DA",
    TND: "DT",
    USD: "$",
    EUR: "€",
    GBP: "£",
    MAD: "DH",
  };
  return `${value} ${symbols[currency] ?? currency}`;
}

export function formatDate(date: Date | string, locale = "en-GB") {
  return new Date(date).toLocaleDateString(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatDateTime(date: Date | string, locale = "en-GB") {
  return new Date(date).toLocaleString(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function truncate(text: string, length = 120) {
  return text.length > length ? `${text.slice(0, length).trimEnd()}…` : text;
}

export function parseTags(value: string | null | undefined) {
  if (!value) return [];
  return value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

export function firstImage(images: { imageUrl: string }[]) {
  return images[0]?.imageUrl ?? "/images/products/tees-folded.jpg";
}

export function totalStock(product: { stockQuantity: number; sizeMode: string; variants: { stockQuantity: number }[] }) {
  if (product.sizeMode === "MULTIPLE") return product.variants.reduce((sum, variant) => sum + variant.stockQuantity, 0);
  return product.stockQuantity;
}
