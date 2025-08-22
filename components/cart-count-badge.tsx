"use client"

import { useCart } from "@/hooks/use-cart"

interface CartCountBadgeProps {
  className?: string
}

export function CartCountBadge({ className }: CartCountBadgeProps) {
  const { cartCount, isLoading } = useCart()

  if (isLoading || cartCount === 0) {
    return null
  }

  return (
    <span
      className={`absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-artisan-accent-orange text-xs text-white ${className}`}
    >
      {cartCount > 99 ? "99+" : cartCount}
    </span>
  )
}
