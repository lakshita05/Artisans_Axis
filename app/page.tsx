import Hero from "@/components/hero"
import FeaturedProducts from "@/components/featured-products"
import CategoryCards from "@/components/category-cards"
import NewArrivals from "@/components/new-arrivals"
import BrandStory from "@/components/brand-story"
import Testimonials from "@/components/testimonials"
import Newsletter from "@/components/newsletter"

export default async function HomePage() {
  return (
    <main className="flex-1">
      {/* Hero Banner */}
      <Hero />

      {/* Featured Products Section */}
      <FeaturedProducts />

      {/* Product Categories Section */}
      <CategoryCards />

      {/* New Arrivals Section */}
      <NewArrivals />

      {/* Brand Story Section */}
      <BrandStory />

      {/* Customer Testimonials Section */}
      <Testimonials />

      {/* Newsletter Signup Section */}
      <Newsletter />
    </main>
  )
}
