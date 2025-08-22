import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ShoppingCart } from "lucide-react"
import type { CartItem } from "@/lib/db" // Import types from lib/db
import { createClient } from "@/lib/supabase/server" // Use server client for initial fetch
import { getCartItemsAction } from "@/app/actions" // Import Server Actions
import CartClient from "@/components/cart-client"

export default async function CartPage() {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  let initialCartItems: CartItem[] = []
  if (user) {
    try {
      initialCartItems = await getCartItemsAction(user.id) // Call the Server Action
    } catch (error) {
      console.error("Error fetching cart items:", error)
    }
  }

  if (!user) {
    return (
      <main className="container mx-auto px-4 py-8 md:py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-artisan-text-primary">
          Your Shopping Cart
        </h1>
        <div className="flex flex-col items-center justify-center py-20 text-center bg-artisan-card-white rounded-lg shadow-lg">
          <ShoppingCart className="h-20 w-20 text-muted-foreground mb-6" />
          <p className="text-xl text-muted-foreground mb-4">Please sign in to view your cart.</p>
          <p className="text-muted-foreground mb-6">
            Sign in to save your items and continue shopping where you left off.
          </p>
          <Button
            asChild
            className="bg-artisan-accent-orange hover:bg-artisan-accent-yellow text-white transition-colors"
          >
            <Link href="/auth/signin?redirect=/cart">Sign In</Link>
          </Button>
        </div>
      </main>
    )
  }

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-artisan-text-primary">Your Shopping Cart</h1>
      <CartClient initialCartItems={initialCartItems} userId={user.id} />
    </main>
  )
}
