import Image from "next/image"
import { sanitizeImageSrc } from "@/lib/utils"
import Link from "next/link"
import { getBlogPosts } from "@/lib/db"
import { ArrowRight } from "lucide-react"

export default async function BlogPage() {
  const posts = await getBlogPosts()

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-artisan-text-primary">
        Artisan Stories & Culture
      </h1>
      <p className="text-center text-lg text-muted-foreground mb-10">
        Dive into the world of Indian craftsmanship, learn about our artisans, and explore the rich cultural heritage
        behind each product.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-artisan-card-white rounded-lg shadow-lg overflow-hidden group transition-all duration-300 hover:shadow-xl"
          >
            <Link href={`/blog/${post.slug}`}>
              <Image
                src={sanitizeImageSrc(
                  post.image_url,
                  "/placeholder.svg?height=300&width=500&query=blog post image",
                )}
                alt={post.title}
                width={500}
                height={300}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-2 text-artisan-text-primary group-hover:text-artisan-accent-orange transition-colors">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                {post.content.split("\n")[0].substring(0, 150)}... {/* Simple excerpt from markdown */}
              </p>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center text-artisan-accent-orange hover:underline transition-colors"
              >
                Read More <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
