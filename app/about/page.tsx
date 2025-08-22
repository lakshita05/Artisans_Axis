import Image from "next/image"
import { sanitizeImageSrc } from "@/lib/utils"

export default function AboutPage() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-artisan-text-primary">About Artisan Axis</h1>

      <section className="mb-12 md:mb-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-semibold text-artisan-accent-orange">Our Brand Story</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Artisan Axis was born from a passion to connect the rich heritage of Indian craftsmanship with a global
              audience. We believe in the power of handmade, the beauty of tradition, and the stories woven into every
              unique piece. Our journey began with a simple idea: to create a platform where skilled artisans can
              showcase their incredible talent and where customers can discover authentic, high-quality handcrafted
              products.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Every item on Artisan Axis is carefully curated, ensuring it meets our standards of artistry, quality, and
              ethical sourcing. We are committed to supporting artisan communities, preserving traditional art forms,
              and promoting sustainable practices.
            </p>
          </div>
          <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden shadow-lg">
            <Image
              src={sanitizeImageSrc(
                "https://i.etsystatic.com/16186062/r/il/9462ee/6966189548/il_340x340.6966189548_7wkx.jpg",
              )}
              alt="Artisan working"
              layout="fill"
              objectFit="cover"
              className="rounded-lg"
            />
          </div>
        </div>
      </section>

      <section id="artisans" className="mb-12 md:mb-16 bg-artisan-bg-light p-8 rounded-lg shadow-inner">
        <h2 className="text-2xl md:text-3xl font-semibold text-center mb-8 text-artisan-accent-orange">
          Meet Our Artisans
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="text-center space-y-4">
            <Image
              src={sanitizeImageSrc(
                "https://imgs.search.brave.com/JIZ1UG3nLySZXXwRcHFuK8aBkiqMkGdz7NewDB1RLTI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTQ1/MDI2ODU1OC9waG90/by9zdW1tZXItc2Vs/ZmllLmpwZz9zPTYx/Mng2MTImdz0wJms9/MjAmYz1JaXZHUUlY/VjdwQ3VfdHIxMEkw/a2FEb3VVdElpX3BL/ek9ycUJfTkFHb0NB/PQ",
              )}
              alt="Artisan 1"
              width={150}
              height={150}
              className="rounded-full mx-auto object-cover w-32 h-32 border-4 border-artisan-accent-yellow"
            />
            <h3 className="text-xl font-semibold text-artisan-text-primary">Priya Sharma</h3>
            <p className="text-muted-foreground">Master Potter from Rajasthan</p>
            <p className="text-sm text-muted-foreground">
              Priya's family has been crafting pottery for generations. Her pieces reflect the vibrant colors and
              intricate patterns of her heritage.
            </p>
          </div>
          <div className="text-center space-y-4">
            <Image
              src={sanitizeImageSrc(
                "https://imgs.search.brave.com/WGB8aJ9IWvmNU2SRCWnlv3bkf1LWrX8BPOqvWKgL0mw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9wb3J0/cmFpdC1oYW5kc29t/ZS1pbmRpYW4tbWFu/LXdlYXJpbmctd2hp/dGUtNDAyOTMwNjcu/anBn",
              )}
              alt="Artisan 2"
              width={150}
              height={150}
              className="rounded-full mx-auto object-cover w-32 h-32 border-4 border-artisan-accent-yellow"
            />
            <h3 className="text-xl font-semibold text-artisan-text-primary">Rahul Singh</h3>
            <p className="text-muted-foreground">Miniature Painter from Udaipur</p>
            <p className="text-sm text-muted-foreground">
              Rahul specializes in traditional miniature paintings, bringing ancient stories to life with delicate
              brushstrokes.
            </p>
          </div>
          <div className="text-center space-y-4">
            <Image
              src={sanitizeImageSrc(
                "https://imgs.search.brave.com/ub5hCqUjAJfKqxM5aZCpJjhO9sADaauVFRRcHNzalOo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9pbmRp/YW4tbWF0dXJlLXdv/bWFuLTI4MDQ3MDE4/LmpwZw",
              )}
              alt="Artisan 3"
              width={150}
              height={150}
              className="rounded-full mx-auto object-cover w-32 h-32 border-4 border-artisan-accent-yellow"
            />
            <h3 className="text-xl font-semibold text-artisan-text-primary">Meena Devi</h3>
            <p className="text-muted-foreground">Textile Weaver from Gujarat</p>
            <p className="text-sm text-muted-foreground">
              Meena's expertise lies in traditional weaving techniques, creating stunning textiles and accessories.
            </p>
          </div>
        </div>
      </section>

      <section className="text-center py-12">
        <h2 className="text-2xl md:text-3xl font-semibold text-artisan-text-primary mb-4">Our Mission</h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          To empower artisans, preserve cultural heritage, and bring the beauty of handcrafted Indian products to homes
          around the world.
        </p>
      </section>
    </main>
  )
}
