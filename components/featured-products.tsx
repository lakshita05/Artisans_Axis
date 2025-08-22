import Link from "next/link"
import { Button } from "@/components/ui/button"
import ProductCard from "@/components/product-card"
import { getProducts } from "@/lib/db"
import { ArrowRight, Star } from "lucide-react"

export default async function FeaturedProducts() {
  const products = await getProducts()

  // Get featured products (first 6 products for now - you could add a featured flag to the database)
  const featuredProducts = products.slice(0, 6)

  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="text-center mb-8 sm:mb-12">
        <div className="inline-flex items-center gap-2 bg-artisan-accent-orange/10 rounded-full px-3 py-1.5 sm:px-4 sm:py-2 mb-3 sm:mb-4">
          <Star className="h-3 w-3 sm:h-4 sm:w-4 text-artisan-accent-orange" />
          <span className="text-xs sm:text-sm font-medium text-artisan-accent-orange">Handpicked Selection</span>
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-artisan-text-primary mb-3 sm:mb-4">
          Featured Products
        </h2>
        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
          Discover our most loved handcrafted pieces, carefully selected for their exceptional quality, unique design,
          and the remarkable stories behind their creation.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="text-center">
        <Button
          asChild
          variant="outline"
          size="lg"
          className="border-2 border-artisan-accent-orange text-artisan-accent-orange hover:bg-artisan-accent-orange hover:text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full bg-transparent transition-all duration-300 text-sm sm:text-base"
        >
          <Link href="/products" className="flex items-center gap-2">
            View All Products
            <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </Link>
        </Button>
      </div>
    </section>
  )
}
