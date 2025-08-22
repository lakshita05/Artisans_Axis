import { createClient } from "@/lib/supabase/server" // Use server-side Supabase client
import {
  getUserProfile,
  getUserOrders,
  getWishlistItems, // Use the db function instead of the action
  type UserProfile,
  type Order,
  type WishlistItem,
} from "@/lib/db"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import ProfileClient from "@/components/profile-client"

export default async function UserProfilePage() {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return (
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="flex items-center justify-center min-h-[calc(100vh-200px)] bg-artisan-bg-light">
          <div className="text-center bg-artisan-card-white p-8 rounded-lg shadow-lg">
            <h1 className="text-2xl font-bold text-artisan-text-primary mb-4">Sign In Required</h1>
            <p className="text-lg text-muted-foreground mb-6">
              Please sign in to view your profile and manage your account.
            </p>
            <Button
              asChild
              className="bg-artisan-accent-orange hover:bg-artisan-accent-yellow text-white transition-colors"
            >
              <Link href="/auth/signin?redirect=/profile">Sign In</Link>
            </Button>
          </div>
        </div>
      </main>
    )
  }

  let initialUserProfile: UserProfile | null = null
  let initialUserOrders: Order[] = []
  let initialWishlistItems: WishlistItem[] = []

  try {
    initialUserProfile = await getUserProfile(user.id)
    initialUserOrders = await getUserOrders(user.id)
    initialWishlistItems = await getWishlistItems(user.id) // Use the db function
  } catch (error) {
    console.error("Error fetching user data:", error)
  }

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-artisan-text-primary">My Profile</h1>
      <ProfileClient
        initialUserProfile={initialUserProfile}
        initialUserOrders={initialUserOrders}
        initialWishlistItems={initialWishlistItems}
        currentUserId={user.id}
      />
    </main>
  )
}
