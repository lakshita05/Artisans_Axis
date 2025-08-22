"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import type { CartItem, WishlistItem } from "@/lib/db"
import { redirect } from "next/navigation"

// --- Cart Functions ---
export async function getCartItemsAction(userId: string): Promise<CartItem[]> {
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

export async function addToCartAction(
  userId: string,
  productId: string,
  quantity = 1,
): Promise<{ success: boolean; message: string }> {
  const supabase = createClient()

  // Check if item already exists in cart
  const { data: existingItem, error: checkError } = await supabase
    .from("cart_items")
    .select("*")
    .eq("user_id", userId)
    .eq("product_id", productId)
    .single()

  if (checkError && checkError.code !== "PGRST116") {
    console.error("Error checking cart item:", checkError)
    return { success: false, message: "Failed to add item to cart" }
  }

  if (existingItem) {
    // Update quantity
    const { error: updateError } = await supabase
      .from("cart_items")
      .update({ quantity: existingItem.quantity + quantity })
      .eq("id", existingItem.id)

    if (updateError) {
      console.error("Error updating cart item:", updateError)
      return { success: false, message: "Failed to update cart item" }
    }
  } else {
    // Add new item
    const { error: insertError } = await supabase.from("cart_items").insert({
      user_id: userId,
      product_id: productId,
      quantity: quantity,
    })

    if (insertError) {
      console.error("Error adding cart item:", insertError)
      return { success: false, message: "Failed to add item to cart" }
    }
  }

  revalidatePath("/cart")
  return { success: true, message: "Item added to cart successfully!" }
}

export async function updateCartItemQuantityAction(
  userId: string,
  productId: string,
  newQuantity: number,
): Promise<{ success: boolean; message: string }> {
  const supabase = createClient()

  if (newQuantity <= 0) {
    return removeCartItemAction(userId, productId)
  }

  const { error } = await supabase
    .from("cart_items")
    .update({ quantity: newQuantity })
    .eq("user_id", userId)
    .eq("product_id", productId)

  if (error) {
    console.error("Error updating cart quantity:", error)
    return { success: false, message: "Failed to update cart quantity" }
  }

  revalidatePath("/cart")
  return { success: true, message: "Cart updated successfully!" }
}

export async function removeCartItemAction(
  userId: string,
  productId: string,
): Promise<{ success: boolean; message: string }> {
  const supabase = createClient()

  const { error } = await supabase.from("cart_items").delete().eq("user_id", userId).eq("product_id", productId)

  if (error) {
    console.error("Error removing cart item:", error)
    return { success: false, message: "Failed to remove item from cart" }
  }

  revalidatePath("/cart")
  return { success: true, message: "Item removed from cart successfully!" }
}

export async function clearCartAction(userId: string): Promise<{ success: boolean; message: string }> {
  const supabase = createClient()
  const { error } = await supabase.from("cart_items").delete().eq("user_id", userId)

  if (error) {
    console.error("Error clearing cart:", error)
    return { success: false, message: "Failed to clear cart." }
  }
  return { success: true, message: "Cart cleared successfully." }
}

// --- Wishlist Functions ---
export async function getWishlistItemsAction(userId: string): Promise<WishlistItem[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("wishlist_items")
    .select("*, products(*)")
    .eq("user_id", userId)
    .order("created_at", { ascending: true })

  if (error) {
    console.error("Error fetching wishlist items:", error)
    return []
  }
  return data as WishlistItem[]
}

export async function addToWishlistAction(
  userId: string,
  productId: string,
): Promise<{ success: boolean; message: string }> {
  const supabase = createClient()

  // Check if item already exists in wishlist
  const { data: existingItem, error: checkError } = await supabase
    .from("wishlist_items")
    .select("*")
    .eq("user_id", userId)
    .eq("product_id", productId)
    .single()

  if (checkError && checkError.code !== "PGRST116") {
    console.error("Error checking wishlist item:", checkError)
    return { success: false, message: "Failed to add item to wishlist" }
  }

  if (existingItem) {
    return { success: false, message: "Item already in wishlist" }
  }

  // Add new item
  const { error: insertError } = await supabase.from("wishlist_items").insert({
    user_id: userId,
    product_id: productId,
  })

  if (insertError) {
    console.error("Error adding wishlist item:", insertError)
    return { success: false, message: "Failed to add item to wishlist" }
  }

  revalidatePath("/profile")
  return { success: true, message: "Item added to wishlist successfully!" }
}

export async function removeWishlistItemAction(
  userId: string,
  productId: string,
): Promise<{ success: boolean; message: string }> {
  const supabase = createClient()

  const { error } = await supabase.from("wishlist_items").delete().eq("user_id", userId).eq("product_id", productId)

  if (error) {
    console.error("Error removing wishlist item:", error)
    return { success: false, message: "Failed to remove item from wishlist" }
  }

  revalidatePath("/profile")
  return { success: true, message: "Item removed from wishlist successfully!" }
}

// --- Newsletter Functions ---
export async function subscribeToNewsletterAction(email: string): Promise<{ success: boolean; error?: string }> {
  const supabase = createClient()

  if (!email) {
    return { success: false, error: "Email is required" }
  }

  // Check if email already exists
  const { data: existingSubscriber, error: checkError } = await supabase
    .from("newsletter_subscribers")
    .select("*")
    .eq("email", email)
    .single()

  if (checkError && checkError.code !== "PGRST116") {
    console.error("Error checking newsletter subscriber:", checkError)
    return { success: false, error: "Failed to subscribe to newsletter" }
  }

  if (existingSubscriber) {
    return { success: false, error: "Email already subscribed to newsletter" }
  }

  // Add new subscriber
  const { error: insertError } = await supabase.from("newsletter_subscribers").insert({ email })

  if (insertError) {
    console.error("Error adding newsletter subscriber:", insertError)
    return { success: false, error: "Failed to subscribe to newsletter" }
  }

  return { success: true }
}

// --- Review Functions ---
export async function submitReviewAction(formData: FormData) {
  const supabase = createClient()

  // Get the current user
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser()

  if (userError || !user) {
    redirect("/auth/signin")
  }

  const productId = formData.get("productId") as string
  const rating = Number.parseInt(formData.get("rating") as string)
  const title = formData.get("title") as string
  const comment = formData.get("comment") as string

  // Validate required fields
  if (!productId || !rating || !comment) {
    return { success: false, message: "Product ID, rating, and comment are required" }
  }

  if (rating < 1 || rating > 5) {
    return { success: false, message: "Rating must be between 1 and 5" }
  }

  if (comment.length < 10) {
    return { success: false, message: "Comment must be at least 10 characters long" }
  }

  // Check if user has already reviewed this product
  const { data: existingReview, error: checkError } = await supabase
    .from("reviews")
    .select("*")
    .eq("user_id", user.id)
    .eq("product_id", productId)
    .single()

  if (checkError && checkError.code !== "PGRST116") {
    console.error("Error checking existing review:", checkError)
    return { success: false, message: "Failed to submit review" }
  }

  if (existingReview) {
    return { success: false, message: "You have already reviewed this product" }
  }

  // Check if user has purchased this product (for verified purchase badge)
  const { data: orderItems, error: orderError } = await supabase
    .from("order_items")
    .select("*")
    .eq("product_id", productId)
    .eq("user_id", user.id)

  const verifiedPurchase = !orderError && orderItems && orderItems.length > 0

  // Insert the review
  const { error: insertError } = await supabase.from("reviews").insert({
    user_id: user.id,
    product_id: productId,
    rating: rating,
    title: title || null,
    comment: comment,
    verified_purchase: verifiedPurchase,
    helpful_count: 0,
  })

  if (insertError) {
    console.error("Error inserting review:", insertError)
    return { success: false, message: "Failed to submit review" }
  }

  revalidatePath(`/products/${productId}`)
  return { success: true, message: "Review submitted successfully!" }
}

// --- Order Functions ---
export async function createOrderAction(formData: FormData) {
  const supabase = createClient()

  // Get the current user
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser()

  if (userError || !user) {
    redirect("/auth/signin")
  }

  // Extract form data
  const email = formData.get("email") as string
  const phone = formData.get("phone") as string
  const fullName = formData.get("fullName") as string
  const company = formData.get("company") as string
  const address = formData.get("address") as string
  const address2 = formData.get("address2") as string
  const city = formData.get("city") as string
  const state = formData.get("state") as string
  const zipCode = formData.get("zipCode") as string
  const country = formData.get("country") as string

  // Billing address (use shipping if same)
  const billingFullName = (formData.get("billingFullName") as string) || fullName
  const billingAddress = (formData.get("billingAddress") as string) || address
  const billingCity = (formData.get("billingCity") as string) || city
  const billingState = (formData.get("billingState") as string) || state
  const billingZipCode = (formData.get("billingZipCode") as string) || zipCode
  const billingCountry = (formData.get("billingCountry") as string) || country

  // Payment details
  const cardNumber = formData.get("cardNumber") as string
  const expMonth = formData.get("expMonth") as string
  const expYear = formData.get("expYear") as string
  const cvv = formData.get("cvv") as string
  const cardName = formData.get("cardName") as string

  // Get cart items to calculate total
  const { data: cartItems, error: cartError } = await supabase
    .from("cart_items")
    .select("*, products(*)")
    .eq("user_id", user.id)

  if (cartError || !cartItems || cartItems.length === 0) {
    return { success: false, message: "No items in cart" }
  }

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + item.products.price * item.quantity, 0)
  const shipping = subtotal >= 50 ? 0 : 5.0
  const tax = subtotal * 0.08
  const totalAmount = subtotal + shipping + tax

  const shippingAddress = {
    fullName,
    company,
    address,
    address2,
    city,
    state,
    zipCode,
    country,
    email,
    phone,
  }

  const paymentDetails = {
    cardType: "Credit Card",
    lastFour: cardNumber.slice(-4),
    cardName,
    expMonth,
    expYear,
  }

  // Create order
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      user_id: user.id,
      total_amount: totalAmount,
      status: "pending",
      shipping_address: shippingAddress,
      payment_details: paymentDetails,
    })
    .select()
    .single()

  if (orderError) {
    console.error("Error creating order:", orderError)
    return { success: false, message: "Failed to create order" }
  }

  // Create order items
  const orderItems = cartItems.map((item) => ({
    order_id: order.id,
    product_id: item.product_id,
    user_id: user.id,
    quantity: item.quantity,
    price_at_time: item.products.price,
  }))

  const { error: orderItemsError } = await supabase.from("order_items").insert(orderItems)

  if (orderItemsError) {
    console.error("Error creating order items:", orderItemsError)
    return { success: false, message: "Failed to create order items" }
  }

  // Clear cart after successful order
  const { error: clearCartError } = await supabase.from("cart_items").delete().eq("user_id", user.id)

  if (clearCartError) {
    console.error("Error clearing cart:", clearCartError)
  }

  revalidatePath("/cart")
  return { success: true, orderId: order.id, message: "Order created successfully!" }
}
