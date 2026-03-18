import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind CSS classes safely — resolves conflicts using tailwind-merge
 * and supports conditional classes via clsx.
 *
 * @example
 * cn("px-4 py-2", isActive && "bg-vusion-red", className)
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Formats a price value to a locale string.
 * @example formatPrice(199, "EUR") → "€199"
 */
export function formatPrice(
  amount: number | string,
  currencyCode = "EUR"
): string {
  return new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: currencyCode,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(Number(amount));
}
