import Image from "next/image"
import { sanitizeImageSrc } from "@/lib/utils"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Heart, Users, Award, Globe } from "lucide-react"

export default function BrandStory() {
  return (
    <section className="bg-gradient-to-br from-artisan-bg-light to-artisan-card-white py-16 md:py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 bg-artisan-accent-orange/10 rounded-full px-4 py-2 mb-6">
                <Heart className="h-4 w-4 text-artisan-accent-orange" />
                <span className="text-sm font-medium text-artisan-accent-orange">Our Story</span>
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-artisan-text-primary mb-6 leading-tight">
                Bridging Tradition with
                <span className="text-artisan-accent-orange"> Modern Living</span>
              </h2>

              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Artisan Axis was born from a deep appreciation for the incredible craftsmanship that flows through
                India's cultural veins. We believe that every handcrafted piece carries the soul of its creator—their
                stories, traditions, and dreams woven into every detail.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Our mission goes beyond commerce. We're building bridges between ancient artisan traditions and
                contemporary urban lifestyles, ensuring that these timeless skills continue to thrive in our modern
                world.
              </p>
            </div>

            {/* Values */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-artisan-card-white rounded-xl shadow-sm">
                <Users className="h-8 w-8 text-artisan-accent-orange mx-auto mb-3" />
                <h3 className="font-semibold text-artisan-text-primary mb-2">Community First</h3>
                <p className="text-sm text-muted-foreground">
                  Supporting artisan families and preserving cultural heritage
                </p>
              </div>

              <div className="text-center p-4 bg-artisan-card-white rounded-xl shadow-sm">
                <Award className="h-8 w-8 text-artisan-accent-orange mx-auto mb-3" />
                <h3 className="font-semibold text-artisan-text-primary mb-2">Quality Craftsmanship</h3>
                <p className="text-sm text-muted-foreground">Every piece meets our highest standards of artistry</p>
              </div>

              <div className="text-center p-4 bg-artisan-card-white rounded-xl shadow-sm">
                <Globe className="h-8 w-8 text-artisan-accent-orange mx-auto mb-3" />
                <h3 className="font-semibold text-artisan-text-primary mb-2">Global Impact</h3>
                <p className="text-sm text-muted-foreground">Connecting artisans with customers worldwide</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-artisan-accent-orange hover:bg-artisan-accent-yellow text-white px-8 py-3 rounded-full transition-all duration-300"
              >
                <Link href="/about">Learn More About Us</Link>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-2 border-artisan-accent-orange text-artisan-accent-orange hover:bg-artisan-accent-orange hover:text-white px-8 py-3 rounded-full bg-transparent transition-all duration-300"
              >
                <Link href="/about#artisans">Meet Our Artisans</Link>
              </Button>
            </div>
          </div>

          {/* Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative h-48 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src={sanitizeImageSrc(
                      "https://i.etsystatic.com/56564312/r/il/05a0b5/7027572510/il_1588xN.7027572510_sjxz.jpg",
                    )}
                    alt="Artisan crafting pottery"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-32 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src={sanitizeImageSrc(
                      "https://i.etsystatic.com/10577428/r/il/cd1d77/3837586408/il_1588xN.3837586408_ot40.jpg",
                    )}
                    alt="Traditional weaving"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="space-y-4 mt-8">
                <div className="relative h-32 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src={sanitizeImageSrc(
                      "https://i.etsystatic.com/20695127/r/il/d1275b/6726811861/il_1588xN.6726811861_5o0j.jpg",
                    )}
                    alt="Intricate hand painting"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-48 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src={sanitizeImageSrc(
                      "https://i.etsystatic.com/51215026/r/il/64b2cc/5914229367/il_1588xN.5914229367_2uos.jpg",
                    )}
                    alt="Finished handcrafted products"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Floating Stats */}
            <div className="absolute -bottom-6 -left-6 bg-artisan-accent-orange text-white p-6 rounded-2xl shadow-xl">
              <div className="text-2xl font-bold">15+</div>
              <div className="text-sm opacity-90">Years of Heritage</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
