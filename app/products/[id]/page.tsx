import { notFound } from "next/navigation"
import { getDetailedProductById, getRelatedProducts } from "@/lib/db"
import ProductDetailClient from "@/components/product-detail-client"

interface ProductDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = await params
  const product = await getDetailedProductById(id)

  if (!product) {
    notFound()
  }

  // Fetch related products - handle null category_id
  const relatedProducts = await getRelatedProducts(product.id, product.category_id, 4)

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <ProductDetailClient product={product} relatedProducts={relatedProducts} />
    </main>
  )
}
