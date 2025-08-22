import { createClient } from "@/lib/supabase/server"

export interface Product {
  id: string
  name: string
  description: string
  price: number
  image_url: string
  category_id: string
  material: string
  stock_quantity: number
  created_at: string
}

export interface ProductImage {
  id: string
  product_id: string
  image_url: string
  alt_text: string | null
  is_primary: boolean
  sort_order: number
}

export interface ProductVariant {
  id: string
  product_id: string
  variant_type: string
  variant_value: string
  price_adjustment: number
  stock_quantity: number
  is_available: boolean
}

export interface ProductTag {
  id: string
  product_id: string
  tag_name: string
}

export interface ProductReview {
  id: string
  product_id: string
  user_id: string
  rating: number
  title: string | null
  comment: string | null
  verified_purchase: boolean
  helpful_count: number
  created_at: string
  user_profiles?: {
    full_name: string | null
  }
}

export interface DetailedProduct extends Product {
  images: ProductImage[]
  variants: ProductVariant[]
  tags: ProductTag[]
  reviews: ProductReview[]
  category: {
    name: string
    slug: string
  } | null
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  image_url: string
  created_at: string
}

export interface BlogPost {
  id: string
  title: string
  slug: string
  content: string
  author_id: string | null
  image_url: string | null
  published_at: string
  created_at: string
  updated_at: string
}

export interface UserProfile {
  id: string
  full_name: string | null
  avatar_url: string | null
  role: "customer" | "admin"
  created_at: string
  updated_at: string
}

export interface Order {
  id: string
  user_id: string
  total_amount: number
  status: string
  shipping_address: any
  payment_details: any
  created_at: string
  updated_at: string
}

export interface CartItem {
  id: string
  user_id: string
  product_id: string
  quantity: number
  created_at: string
  products: Product
}

export interface WishlistItem {
  id: string
  user_id: string
  product_id: string
  created_at: string
  products: Product
}

export async function getProducts(): Promise<Product[]> {
  const supabase = createClient()
  const { data, error } = await supabase.from("products").select("*")

  if (error) {
    console.error("Error fetching products:", error)
    return []
  }
  return data as Product[]
}

export async function getProductById(id: string): Promise<Product | null> {
  const supabase = createClient()
  const { data, error } = await supabase.from("products").select("*").eq("id", id).single()

  if (error) {
    console.error(`Error fetching product with ID ${id}:`, error)
    return null
  }
  return data as Product
}

export async function getDetailedProductById(id: string): Promise<DetailedProduct | null> {
  const supabase = createClient()

  // Get product with category
  const { data: product, error: productError } = await supabase
    .from("products")
    .select(`
      *,
      categories (
        name,
        slug
      )
    `)
    .eq("id", id)
    .single()

  if (productError) {
    console.error(`Error fetching product with ID ${id}:`, productError)
    return null
  }

  // Get product images
  const { data: images, error: imagesError } = await supabase
    .from("product_images")
    .select("*")
    .eq("product_id", id)
    .order("sort_order", { ascending: true })

  // Get product variants
  const { data: variants, error: variantsError } = await supabase
    .from("product_variants")
    .select("*")
    .eq("product_id", id)
    .eq("is_available", true)

  // Get product tags
  const { data: tags, error: tagsError } = await supabase.from("product_tags").select("*").eq("product_id", id)

  // Get product reviews with user profiles
  const { data: reviews, error: reviewsError } = await supabase
    .from("reviews")
    .select(`
      *,
      user_profiles (
        full_name
      )
    `)
    .eq("product_id", id)
    .order("created_at", { ascending: false })

  return {
    ...product,
    category: product.categories,
    images: images || [],
    variants: variants || [],
    tags: tags || [],
    reviews: reviews || [],
  } as DetailedProduct
}

export async function getCategories(): Promise<Category[]> {
  const supabase = createClient()
  const { data, error } = await supabase.from("categories").select("*").order("name", { ascending: true })

  if (error) {
    console.error("Error fetching categories:", error)
    return []
  }
  return data as Category[]
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const supabase = createClient()
  const { data, error } = await supabase.from("blog_posts").select("*").order("published_at", { ascending: false })

  if (error) {
    console.error("Error fetching blog posts:", error)
    return []
  }
  return data as BlogPost[]
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const supabase = createClient()
  const { data, error } = await supabase.from("blog_posts").select("*").eq("slug", slug).single()

  if (error) {
    console.error(`Error fetching blog post with slug ${slug}:`, error)
    return null
  }
  return data as BlogPost
}

export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  const supabase = createClient()
  const { data, error } = await supabase.from("user_profiles").select("*").eq("id", userId).single()

  if (error) {
    console.error("Error fetching user profile:", error)
    return null
  }
  return data as UserProfile
}

export async function getUserOrders(userId: string): Promise<Order[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching user orders:", error)
    return []
  }
  return data as Order[]
}

export async function getWishlistItems(userId: string): Promise<WishlistItem[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("wishlist_items")
    .select("*, products(*)")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching wishlist items:", error)
    return []
  }
  return data as WishlistItem[]
}

export async function getCartItems(userId: string): Promise<CartItem[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("cart_items")
    .select("*, products(*)")
    .eq("user_id", userId)
    .order("created_at", { ascending: true })

  if (error) {
    console.error("Error fetching cart items:", error)
    return []
  }
  return data as CartItem[]
}

export async function getRelatedProducts(productId: string, categoryId: string | null, limit = 4): Promise<Product[]> {
  const supabase = createClient()

  // If no category_id, return empty array
  if (!categoryId) {
    console.log("No category_id provided for related products")
    return []
  }

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("category_id", categoryId)
    .neq("id", productId)
    .limit(limit)

  if (error) {
    console.error("Error fetching related products:", error)
    return []
  }
  return data as Product[]
}
