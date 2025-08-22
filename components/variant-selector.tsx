"use client"

import { Button } from "@/components/ui/button"
import type { ProductVariant } from "@/lib/db"

interface VariantSelectorProps {
  type: string
  variants: ProductVariant[]
  selectedVariant?: string
  onVariantChange: (variantId: string) => void
}

export default function VariantSelector({ type, variants, selectedVariant, onVariantChange }: VariantSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="font-medium capitalize">{type}:</label>
      <div className="flex flex-wrap gap-2">
        {variants.map((variant) => (
          <Button
            key={variant.id}
            variant={selectedVariant === variant.id ? "default" : "outline"}
            size="sm"
            onClick={() => onVariantChange(variant.id)}
            disabled={!variant.is_available || variant.stock_quantity === 0}
            className={`${
              selectedVariant === variant.id
                ? "bg-artisan-accent-orange hover:bg-artisan-accent-yellow text-white"
                : "border-gray-300 hover:border-artisan-accent-orange"
            } ${!variant.is_available || variant.stock_quantity === 0 ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {variant.variant_value}
            {variant.price_adjustment !== 0 && (
              <span className="ml-1 text-xs">
                ({variant.price_adjustment > 0 ? "+" : ""}${variant.price_adjustment.toFixed(2)})
              </span>
            )}
          </Button>
        ))}
      </div>
    </div>
  )
}
