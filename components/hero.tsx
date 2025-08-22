import Image from "next/image"
import { sanitizeImageSrc } from "@/lib/utils"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative w-full h-[500px] sm:h-[600px] md:h-[700px] lg:h-[800px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={sanitizeImageSrc("https://img.indiahandmade.com/wysiwyg/thegateway.webp")}
          alt="Urban artisan workshop with skilled craftspeople"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-artisan-accent-orange/20 backdrop-blur-sm border border-artisan-accent-orange/30 rounded-full px-3 py-1.5 sm:px-4 sm:py-2 mb-4 sm:mb-6">
          <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-artisan-accent-yellow" />
          <span className="text-xs sm:text-sm font-medium text-white">Authentic Handcrafted Treasures</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight">
          Where Urban Meets
          <span className="block text-artisan-accent-orange">Artisan Craft</span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 mb-6 sm:mb-8 max-w-4xl mx-auto leading-relaxed px-4">
          Discover unique handcrafted pieces from skilled Indian artisans. Each product tells a story of tradition,
          passion, and exceptional craftsmanship that bridges ancient techniques with modern urban aesthetics.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
          <Button
            asChild
            size="lg"
            className="w-full sm:w-auto bg-artisan-accent-orange hover:bg-artisan-accent-yellow text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg rounded-full shadow-xl transition-all duration-300 hover:shadow-2xl transform hover:scale-105"
          >
            <Link href="/products" className="flex items-center justify-center gap-2">
              Explore Collection
              <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-full sm:w-auto border-2 border-white text-white hover:bg-white hover:text-artisan-text-primary px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg rounded-full bg-transparent backdrop-blur-sm transition-all duration-300"
          >
            <Link href="/about">Our Artisans</Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 sm:gap-8 mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-white/20 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-xl sm:text-2xl md:text-3xl font-bold text-artisan-accent-yellow mb-1">500+</div>
            <div className="text-xs sm:text-sm text-white/80">Unique Products</div>
          </div>
          <div className="text-center">
            <div className="text-xl sm:text-2xl md:text-3xl font-bold text-artisan-accent-yellow mb-1">50+</div>
            <div className="text-xs sm:text-sm text-white/80">Master Artisans</div>
          </div>
          <div className="text-center">
            <div className="text-xl sm:text-2xl md:text-3xl font-bold text-artisan-accent-yellow mb-1">10K+</div>
            <div className="text-xs sm:text-sm text-white/80">Happy Customers</div>
          </div>
        </div>
      </div>
    </section>
  )
}
