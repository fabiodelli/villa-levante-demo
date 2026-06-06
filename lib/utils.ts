import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Formatta un prezzo in euro
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

/**
 * Genera un visitor ID anonimo
 */
export function generateVisitorId(): string {
  return `visitor_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`
}

/**
 * Ottieni o crea il visitor ID da localStorage
 */
export function getOrCreateVisitorId(): string {
  if (typeof window === "undefined") return generateVisitorId()

  const stored = localStorage.getItem("villa_levante_visitor_id")
  if (stored) return stored

  const newId = generateVisitorId()
  localStorage.setItem("villa_levante_visitor_id", newId)
  return newId
}

/**
 * Tronca un testo a una lunghezza massima
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + "..."
}
