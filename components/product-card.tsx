"use client"

import Image from "next/image"
import { sanitizeImageSrc } from "@/lib/utils"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Eye } from "lucide-react"
import type { Product } from "@/lib/db"
import { AddToCartButton } from "./add-to-cart-button"
import { AddToWishlistButton } from "./add-to-wishlist-button"

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-artisan-soft-gray bg-artisan-card-white text-foreground shadow-sm group transition-all duration-300 hover:shadow-lg">
      {/* Product Link */}
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative">
          <Image
            src={sanitizeImageSrc(product.image_url, "/placeholder.svg")} 
            alt={product.name}
            width={400}
            height={300}
            className="object-cover w-full h-48 sm:h-56 md:h-60 transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
          {/* Quick View Button */}
          <Button
            variant="secondary"
            size="icon"
            className="absolute top-2 right-2 rounded-full w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 hover:bg-white"
            onClick={(e) => {
              e.preventDefault()
              // Add quick view functionality here
            }}
          >
            <Eye className="h-4 w-4 text-artisan-text-primary" />
          </Button>
        </div>

        {/* Product Info */}
        <div className="p-3 sm:p-4">
          <h3 className="text-base sm:text-lg font-semibold md:text-xl text-artisan-text-primary mb-2 line-clamp-2 group-hover:text-artisan-accent-orange transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3 leading-relaxed">{product.description}</p>
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-lg sm:text-xl font-bold text-artisan-accent-orange">${product.price.toFixed(2)}</h4>
            {product.stock_quantity > 0 ? (
              <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-full">In Stock</span>
            ) : (
              <span className="text-xs text-red-600 font-medium bg-red-50 px-2 py-1 rounded-full">Out of Stock</span>
            )}
          </div>
          {product.material && (
            <p className="text-xs text-muted-foreground mt-2 bg-gray-50 px-2 py-1 rounded-md inline-block">
              Material: {product.material}
            </p>
          )}
        </div>
      </Link>

      {/* Action Buttons */}
      <div className="p-3 sm:p-4 pt-0 flex gap-2">
        <AddToCartButton
          productId={product.id}
          className="flex-1 text-sm sm:text-base py-2 sm:py-2.5"
          showText={true}
        />
        <AddToWishlistButton
          productId={product.id}
          variant="outline"
          size="icon"
          className="w-9 h-9 sm:w-10 sm:h-10 flex-shrink-0"
          showText={false}
        />
      </div>
    </div>
  )
}
