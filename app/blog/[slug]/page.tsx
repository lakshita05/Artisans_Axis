import Image from "next/image"
import { sanitizeImageSrc } from "@/lib/utils"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getBlogPostBySlug, getBlogPosts } from "@/lib/db"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { ArrowLeft, Calendar, User } from "lucide-react"
import { Button } from "@/components/ui/button"

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = await getBlogPostBySlug(slug)

  if (!post) {
    notFound()
  }

  // Get related posts (other blog posts, excluding current one)
  const allPosts = await getBlogPosts()
  const relatedPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 3)

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      {/* Back to Blog Button */}
      <div className="mb-8">
        <Button
          asChild
          variant="outline"
          className="border-artisan-accent-orange text-artisan-accent-orange hover:bg-artisan-accent-orange hover:text-white bg-transparent"
        >
          <Link href="/blog" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>
        </Button>
      </div>

      <article className="max-w-4xl mx-auto">
        {/* Hero Image */}
        {post.image_url && (
          <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden mb-8 shadow-lg">
            <Image
              src={sanitizeImageSrc(post.image_url, "/placeholder.svg")}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Article Header */}
        <header className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-artisan-text-primary leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center justify-center gap-6 text-muted-foreground text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <time dateTime={post.published_at}>
                {new Date(post.published_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </div>
            {post.author_id && (
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>Artisan Axis Team</span>
              </div>
            )}
          </div>
        </header>

        {/* Article Content */}
        <div className="bg-artisan-card-white p-8 md:p-12 rounded-xl shadow-lg">
          <div className="prose prose-lg max-w-none text-artisan-text-primary prose-headings:text-artisan-text-primary prose-a:text-artisan-accent-orange prose-strong:text-artisan-text-primary prose-ul:text-artisan-text-primary prose-ol:text-artisan-text-primary">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => (
                  <h1 className="text-3xl font-bold text-artisan-accent-orange mb-6">{children}</h1>
                ),
                h2: ({ children }) => (
                  <h2 className="text-2xl font-semibold text-artisan-accent-orange mb-4 mt-8">{children}</h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-xl font-semibold text-artisan-text-primary mb-3 mt-6">{children}</h3>
                ),
                p: ({ children }) => <p className="mb-4 leading-relaxed">{children}</p>,
                ul: ({ children }) => <ul className="mb-4 pl-6 space-y-2">{children}</ul>,
                ol: ({ children }) => <ol className="mb-4 pl-6 space-y-2">{children}</ol>,
                li: ({ children }) => <li className="leading-relaxed">{children}</li>,
                a: ({ href, children }) => (
                  <a href={href} className="text-artisan-accent-orange hover:underline font-medium">
                    {children}
                  </a>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="border-l-4 border-artisan-accent-orange pl-6 py-2 my-6 bg-artisan-bg-light rounded-r-lg italic">
                    {children}
                  </blockquote>
                ),
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-artisan-text-primary">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <Link
                  key={relatedPost.id}
                  href={`/blog/${relatedPost.slug}`}
                  className="group bg-artisan-card-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                >
                  {relatedPost.image_url && (
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={sanitizeImageSrc(relatedPost.image_url, "/placeholder.svg")}
                        alt={relatedPost.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="font-semibold text-artisan-text-primary group-hover:text-artisan-accent-orange transition-colors line-clamp-2">
                      {relatedPost.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-2">
                      {new Date(relatedPost.published_at).toLocaleDateString()}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Call to Action */}
        <div className="mt-16 text-center bg-gradient-to-r from-artisan-accent-orange to-artisan-accent-yellow p-8 rounded-xl text-white">
          <h3 className="text-2xl font-bold mb-4">Discover Our Handcrafted Collection</h3>
          <p className="mb-6 opacity-90">Explore authentic Indian handicrafts and support traditional artisans.</p>
          <Button asChild size="lg" className="bg-white text-artisan-accent-orange hover:bg-gray-100">
            <Link href="/products">Shop Now</Link>
          </Button>
        </div>
      </article>
    </main>
  )
}
