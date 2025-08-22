import Link from "next/link"
import { Button } from "@/components/ui/button"
import ProductCard from "@/components/product-card"
import { getProducts } from "@/lib/db"
import { ArrowRight, Zap, Clock } from "lucide-react"

export default async function NewArrivals() {
  const products = await getProducts()

  // Get newest products (sorted by created_at, take first 4)
  const newArrivals = products
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 4)

  if (newArrivals.length === 0) {
    return null
  }

  return (
    <section className="container mx-auto px-4 py-16 md:py-20 lg:py-24">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-artisan-accent-yellow/10 rounded-full px-4 py-2 mb-4">
          <Zap className="h-4 w-4 text-artisan-accent-yellow" />
          <span className="text-sm font-medium text-artisan-accent-orange">Fresh from the Workshop</span>
        </div>

        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-artisan-text-primary mb-4">Latest Drops</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Be the first to discover our newest handcrafted treasures. Each piece represents the latest innovations from
          our talented artisan community.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-12">
        {newArrivals.map((product, index) => (
          <div key={product.id} className="relative">
            {/* New Badge */}
            <div className="absolute top-4 left-4 z-20 bg-artisan-accent-yellow text-artisan-text-primary px-3 py-1 rounded-full text-xs font-bold shadow-lg">
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                NEW
              </div>
            </div>
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      <div className="text-center">
        <Button
          asChild
          size="lg"
          className="bg-artisan-accent-yellow hover:bg-artisan-accent-orange text-artisan-text-primary hover:text-white px-8 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          <Link href="/products?sort=newest" className="flex items-center gap-2">
            See All New Arrivals
            <ArrowRight className="h-5 w-5" />
          </Link>
        </Button>
      </div>
    </section>
  )
}
