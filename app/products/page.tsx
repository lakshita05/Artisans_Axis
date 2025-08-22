import { getProducts, getCategories } from "@/lib/db"
import FilterSortProducts from "@/components/filter-sort-products"

export default async function ProductsPage() {
  const products = await getProducts()
  const categories = await getCategories()

  // Extract unique materials from products for filtering
  const materials = Array.from(new Set(products.map((p) => p.material))).filter(Boolean) as string[]

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-artisan-text-primary">
        Our Handcrafted Collection
      </h1>

      <FilterSortProducts initialProducts={products} categories={categories} materials={materials} />
    </main>
  )
}
