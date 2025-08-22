"use client"

import { useState } from "react"
import { Star, ShoppingCart, Heart, Shield, Truck, RotateCcw } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AddToCartButton } from "@/components/add-to-cart-button"
import { AddToWishlistButton } from "@/components/add-to-wishlist-button"
import ProductImageGallery from "@/components/product-image-gallery"
import { sanitizeImageSrc } from "@/lib/utils"
import VariantSelector from "@/components/variant-selector"
import ProductReviews from "@/components/product-reviews"
import RelatedProductsCarousel from "@/components/related-products-carousel"
import type { DetailedProduct, Product } from "@/lib/db"

interface ProductDetailClientProps {
  product: DetailedProduct
  relatedProducts: Product[]
}

export default function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({})
  const [quantity, setQuantity] = useState(1)

  // Calculate average rating
  const averageRating =
    product.reviews.length > 0
      ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length
      : 0

  // Calculate price with variant adjustments
  const calculatePrice = () => {
    let basePrice = product.price
    Object.values(selectedVariants).forEach((variantId) => {
      const variant = product.variants.find((v) => v.id === variantId)
      if (variant) {
        basePrice += variant.price_adjustment
      }
    })
    return basePrice
  }

  // Group variants by type
  const variantGroups = product.variants.reduce(
    (groups, variant) => {
      if (!groups[variant.variant_type]) {
        groups[variant.variant_type] = []
      }
      groups[variant.variant_type].push(variant)
      return groups
    },
    {} as Record<string, typeof product.variants>,
  )

  return (
    <div className="space-y-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-muted-foreground">
        <span>Home</span> / <span>{product.category?.name}</span> /{" "}
        <span className="text-artisan-text-primary">{product.name}</span>
      </nav>

      {/* Main Product Section */}
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          <ProductImageGallery
            images={
              product.images.length > 0
                ? product.images
                : [
                    {
                      id: "1",
                      product_id: product.id,
                      image_url: sanitizeImageSrc(product.image_url, "/placeholder.svg?height=600&width=600"),
                      alt_text: product.name,
                      is_primary: true,
                      sort_order: 0,
                    },
                  ]
            }
          />
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-artisan-text-primary mb-2">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${i < Math.floor(averageRating) ? "fill-artisan-accent-yellow text-artisan-accent-yellow" : "text-gray-300"}`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                ({product.reviews.length} {product.reviews.length === 1 ? "review" : "reviews"})
              </span>
            </div>

            {/* Price */}
            <div className="text-3xl font-bold text-artisan-accent-orange mb-4">${calculatePrice().toFixed(2)}</div>

            {/* Tags */}
            {product.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {product.tags.map((tag) => (
                  <Badge key={tag.id} variant="secondary" className="bg-artisan-soft-gray text-artisan-text-primary">
                    {tag.tag_name}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Description */}
          <div className="prose prose-sm max-w-none">
            <p className="text-muted-foreground leading-relaxed">{product.description}</p>
          </div>

          {/* Product Details */}
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="font-medium">Material:</span>
              <span>{product.material}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Availability:</span>
              <span className={product.stock_quantity > 0 ? "text-green-600" : "text-red-600"}>
                {product.stock_quantity > 0 ? `In Stock (${product.stock_quantity})` : "Out of Stock"}
              </span>
            </div>
          </div>

          {/* Variant Selectors */}
          {Object.keys(variantGroups).length > 0 && (
            <div className="space-y-4">
              {Object.entries(variantGroups).map(([type, variants]) => (
                <VariantSelector
                  key={type}
                  type={type}
                  variants={variants}
                  selectedVariant={selectedVariants[type]}
                  onVariantChange={(variantId) => setSelectedVariants((prev) => ({ ...prev, [type]: variantId }))}
                />
              ))}
            </div>
          )}

          {/* Quantity Selector */}
          <div className="flex items-center gap-4">
            <label className="font-medium">Quantity:</label>
            <div className="flex items-center border rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-2 hover:bg-gray-100 transition-colors"
                disabled={quantity <= 1}
              >
                -
              </button>
              <span className="px-4 py-2 border-x">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stock_quantity, quantity + 1))}
                className="px-3 py-2 hover:bg-gray-100 transition-colors"
                disabled={quantity >= product.stock_quantity}
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <AddToCartButton
              productId={product.id}
              className="flex-1 bg-artisan-accent-orange hover:bg-artisan-accent-yellow text-white py-3 text-lg rounded-full shadow-md transition-colors"
              size="lg"
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              Add to Cart
            </AddToCartButton>
            <AddToWishlistButton
              productId={product.id}
              variant="outline"
              className="border-artisan-accent-orange text-artisan-accent-orange hover:bg-artisan-accent-orange hover:text-white py-3 px-6 rounded-full transition-colors"
              size="lg"
            >
              <Heart className="h-5 w-5" />
            </AddToWishlistButton>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t">
            <div className="flex flex-col items-center text-center">
              <Truck className="h-8 w-8 text-artisan-accent-orange mb-2" />
              <span className="text-xs font-medium">Free Shipping</span>
              <span className="text-xs text-muted-foreground">On orders over $50</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <Shield className="h-8 w-8 text-artisan-accent-orange mb-2" />
              <span className="text-xs font-medium">Secure Payment</span>
              <span className="text-xs text-muted-foreground">SSL Protected</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <RotateCcw className="h-8 w-8 text-artisan-accent-orange mb-2" />
              <span className="text-xs font-medium">Easy Returns</span>
              <span className="text-xs text-muted-foreground">30-day policy</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabbed Content */}
      <Tabs defaultValue="reviews" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="reviews">Reviews ({product.reviews.length})</TabsTrigger>
          <TabsTrigger value="details">Product Details</TabsTrigger>
          <TabsTrigger value="shipping">Shipping & Returns</TabsTrigger>
        </TabsList>

        <TabsContent value="reviews" className="mt-8">
          <ProductReviews reviews={product.reviews} productId={product.id} />
        </TabsContent>

        <TabsContent value="details" className="mt-8">
          <div className="prose prose-sm max-w-none">
            <h3 className="text-xl font-semibold mb-4">Product Details</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-2">Specifications</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>Material: {product.material}</li>
                  <li>Handcrafted with care</li>
                  <li>Unique artisan design</li>
                  <li>Made to order</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Care Instructions</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>Handle with care</li>
                  <li>Clean with soft cloth</li>
                  <li>Avoid harsh chemicals</li>
                  <li>Store in dry place</li>
                </ul>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="shipping" className="mt-8">
          <div className="prose prose-sm max-w-none">
            <h3 className="text-xl font-semibold mb-4">Shipping & Returns</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-2">Shipping Information</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>Free shipping on orders over $50</li>
                  <li>Standard delivery: 5-7 business days</li>
                  <li>Express delivery: 2-3 business days</li>
                  <li>International shipping available</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Return Policy</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>30-day return policy</li>
                  <li>Items must be in original condition</li>
                  <li>Free return shipping</li>
                  <li>Refund processed within 5-7 days</li>
                </ul>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Related Products */}
      {relatedProducts.length > 0 && <RelatedProductsCarousel products={relatedProducts} />}
    </div>
  )
}
