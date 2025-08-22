import { createClient } from "@/lib/supabase/server"
import { getCartItems } from "@/lib/db"
import { redirect } from "next/navigation"
import CheckoutClient from "@/components/checkout-client"

export default async function CheckoutPage() {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Require login before checkout (redirect if not logged in)
  if (!user) {
    redirect("/auth/signin?redirect=/checkout")
  }

  // Get cart items for the logged-in user
  const cartItems = await getCartItems(user.id)

  // Redirect to cart if no items
  if (cartItems.length === 0) {
    redirect("/cart")
  }

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-artisan-text-primary">Secure Checkout</h1>
      <p className="text-center text-muted-foreground mb-8">
        Complete your order securely. All information is encrypted and protected.
      </p>
      <CheckoutClient cartItems={cartItems} />
    </main>
  )
}
