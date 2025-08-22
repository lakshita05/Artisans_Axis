import Image from "next/image"
import Link from "next/link"
import { getCategories } from "@/lib/db"

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-artisan-text-primary">Browse Categories</h1>
      <p className="text-center text-lg text-muted-foreground mb-10">
        Explore our diverse collection of handcrafted items by category.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {categories.map((category) => (
          <div
            key={category.id}
            className="relative group overflow-hidden rounded-lg shadow-md bg-artisan-card-white transition-all duration-300 hover:shadow-xl"
          >
            <Link href={`/products?category=${category.slug}`} className="absolute inset-0 z-10">
              <span className="sr-only">View {category.name} products</span>
            </Link>
            <Image
              src={category.image_url || "/placeholder.svg?height=300&width=400&query=category " + category.name}
              alt={category.name}
              width={400}
              height={300}
              className="object-cover w-full h-48 transition-transform duration-300 group-hover:scale-105"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold text-artisan-text-primary">{category.name}</h2>
              <p className="text-sm text-muted-foreground line-clamp-2">{category.description}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
