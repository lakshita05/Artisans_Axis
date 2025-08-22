import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function sanitizeImageSrc(input: string | null | undefined, fallback = "/placeholder.svg"): string {
  if (typeof input !== "string") return fallback
  const trimmed = input.trim()
  return trimmed.length > 0 ? trimmed : fallback
}
