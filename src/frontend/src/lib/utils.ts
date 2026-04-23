import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { CATEGORY_LABELS } from "../types";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Convert paise (integer) to formatted INR string: ₹1,299 */
export function formatPrice(paise: bigint): string {
  const rupees = Number(paise) / 100;
  return `₹${rupees.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}

/** Discounted price helper */
export function discountedPrice(
  basePrice: bigint,
  discountPercent: bigint,
): bigint {
  if (discountPercent <= 0n) return basePrice;
  return basePrice - (basePrice * discountPercent) / 100n;
}

/** Convert Motoko nanosecond timestamp to readable date */
export function formatDate(timestamp: bigint): string {
  const ms = Number(timestamp) / 1_000_000;
  return new Date(ms).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** Build a wa.me WhatsApp URL with pre-filled message */
export function buildWhatsAppUrl(
  productName: string,
  customizations: { name?: string; text?: string; quantity?: number },
): string {
  const lines = [`Hi! I'm interested in ordering: *${productName}*`];
  if (customizations.name) lines.push(`Name on item: ${customizations.name}`);
  if (customizations.text) lines.push(`Custom text: ${customizations.text}`);
  if (customizations.quantity)
    lines.push(`Quantity: ${customizations.quantity}`);
  lines.push("Please share price and availability.");
  const message = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/919654939307?text=${message}`;
}

/** Human-readable category label */
export function getCategoryLabel(category: string): string {
  return CATEGORY_LABELS[category] ?? category;
}

/** Truncate text to given length */
export function truncate(text: string, length: number): string {
  return text.length <= length ? text : `${text.slice(0, length)}…`;
}
