import Image from "next/image"
import { sanitizeImageSrc } from "@/lib/utils"
import Link from "next/link"
import { getCategories } from "@/lib/db"
import { ArrowRight, Palette } from "lucide-react"
import { Button } from "@/components/ui/button"

export default async function CategoryCards() {
  const categories = await getCategories()

  return (
    <section className="bg-artisan-bg-light py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 bg-artisan-accent-orange/10 rounded-full px-3 py-1.5 sm:px-4 sm:py-2 mb-3 sm:mb-4">
            <Palette className="h-3 w-3 sm:h-4 sm:w-4 text-artisan-accent-orange" />
            <span className="text-xs sm:text-sm font-medium text-artisan-accent-orange">Handcrafted Categories</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-artisan-text-primary mb-3 sm:mb-4">
            Shop by Craft
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
            Explore our diverse collection of handcrafted items, each category representing centuries of traditional
            artistry passed down through generations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {categories.map((category, index) => (
            <div
              key={category.id}
              className={`relative group overflow-hidden rounded-2xl shadow-lg bg-artisan-card-white transition-all duration-500 hover:shadow-2xl hover:scale-105 ${
                index % 2 === 0 ? "lg:mt-8" : ""
              }`}
            >
              <Link href={`/products?category=${category.slug}`} className="absolute inset-0 z-10">
                <span className="sr-only">View {category.name} products</span>
              </Link>

              <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
                <Image
                  src={sanitizeImageSrc(
                    category.image_url,
                    `/placeholder.svg?height=400&width=300&query=${category.name || "/placeholder.svg"} handcrafted artisan products`
                  )}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-artisan-text-primary/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>

                {/* Category Badge */}
                <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-artisan-accent-orange/90 backdrop-blur-sm text-white px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs font-medium">
                  Handcrafted
                </div>
              </div>

              <div className="p-4 sm:p-6 relative">
                <h3 className="text-lg sm:text-xl font-bold text-artisan-text-primary mb-2 group-hover:text-artisan-accent-orange transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3 sm:mb-4 leading-relaxed">
                  {category.description}
                </p>

                <div className="flex items-center text-artisan-accent-orange font-medium text-sm group-hover:gap-2 transition-all duration-300">
                  <span>Explore Collection</span>
                  <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-12">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-2 border-artisan-accent-orange text-artisan-accent-orange hover:bg-artisan-accent-orange hover:text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full bg-transparent transition-all duration-300 text-sm sm:text-base"
          >
            <Link href="/categories">
              View All Categories
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
