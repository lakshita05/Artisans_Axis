"use client"

import { useState, useTransition, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { format } from "date-fns"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import Image from "next/image"
import { sanitizeImageSrc } from "@/lib/utils"
import type { UserProfile, Order, WishlistItem } from "@/lib/db"
import { removeWishlistItemAction } from "@/app/actions"

interface ProfileClientProps {
  initialUserProfile: UserProfile | null
  initialUserOrders: Order[]
  initialWishlistItems: WishlistItem[]
  currentUserId: string
}

export default function ProfileClient({
  initialUserProfile,
  initialUserOrders,
  initialWishlistItems,
  currentUserId,
}: ProfileClientProps) {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(initialUserProfile)
  const [userOrders, setUserOrders] = useState<Order[]>(initialUserOrders)
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>(initialWishlistItems)
  const [isPending, startTransition] = useTransition()
  const [localError, setLocalError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    // Update local state if initial props change (e.g., after a server action refresh)
    setUserProfile(initialUserProfile)
    setUserOrders(initialUserOrders)
    setWishlistItems(initialWishlistItems)
  }, [initialUserProfile, initialUserOrders, initialWishlistItems])

  const handleRemoveWishlistItem = async (productId: string) => {
    setLocalError(null) // Clear previous errors
    startTransition(async () => {
      const result = await removeWishlistItemAction(currentUserId, productId) // Call the Server Action
      if (result.success) {
        setWishlistItems((prevItems) => prevItems.filter((item) => item.products.id !== productId))
        router.refresh() // Revalidate server data
      } else {
        setLocalError(result.message)
      }
    })
  }

  return (
    <>
      {localError && (
        <div className="text-center text-red-500 mb-4 p-4 bg-red-50 rounded-lg border border-red-200">
          <p>{localError}</p>
        </div>
      )}
      <div className="grid md:grid-cols-3 gap-8">
        {/* User Info Card */}
        <Card className="md:col-span-1 bg-artisan-card-white shadow-lg">
          <CardHeader className="flex flex-col items-center text-center">
            <Avatar className="h-24 w-24 mb-4 border-4 border-artisan-accent-yellow">
              <AvatarImage
                src={userProfile?.avatar_url || "/placeholder.svg?height=100&width=100&query=user avatar"}
                alt="User Avatar"
              />
              <AvatarFallback className="text-xl font-bold bg-artisan-accent-orange text-white">
                {userProfile?.full_name
                  ? userProfile.full_name.charAt(0).toUpperCase()
                  : currentUserId.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <CardTitle className="text-2xl text-artisan-text-primary">{userProfile?.full_name || "User"}</CardTitle>
            <p className="text-muted-foreground text-sm break-all">{currentUserId}</p>
            <p className="text-sm text-muted-foreground capitalize">
              Role: <span className="font-medium text-artisan-accent-orange">{userProfile?.role || "customer"}</span>
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <Separator />
            <div className="text-sm text-muted-foreground space-y-2">
              <p>
                <span className="font-medium">Member since:</span>{" "}
                {format(new Date(userProfile?.created_at || new Date()), "PPP")}
              </p>
              <p>
                <span className="font-medium">Total Orders:</span> {userOrders.length}
              </p>
              <p>
                <span className="font-medium">Wishlist Items:</span> {wishlistItems.length}
              </p>
              {/* Add edit profile button here */}
              <Link href="#" className="text-artisan-accent-orange hover:underline mt-4 block font-medium">
                Edit Profile →
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Order History & Wishlist */}
        <div className="md:col-span-2 space-y-8">
          <Card id="orders" className="bg-artisan-card-white shadow-lg">
            <CardHeader>
              <CardTitle className="text-artisan-accent-orange flex items-center justify-between">
                Order History
                <span className="text-sm font-normal text-muted-foreground">
                  {userOrders.length} {userOrders.length === 1 ? "order" : "orders"}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {userOrders.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground mb-4">You haven't placed any orders yet.</p>
                  <Button
                    asChild
                    className="bg-artisan-accent-orange hover:bg-artisan-accent-yellow text-white transition-colors"
                  >
                    <Link href="/products">Start Shopping</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {userOrders.map((order) => (
                    <div
                      key={order.id}
                      className="border border-artisan-soft-gray p-4 rounded-lg hover:shadow-md transition-shadow"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
                        <div>
                          <h3 className="font-semibold text-artisan-text-primary">
                            Order #{order.id.substring(0, 8).toUpperCase()}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {format(new Date(order.created_at), "PPP 'at' p")}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              order.status === "delivered"
                                ? "bg-green-100 text-green-800"
                                : order.status === "shipped"
                                  ? "bg-blue-100 text-blue-800"
                                  : order.status === "processing"
                                    ? "bg-yellow-100 text-yellow-800"
                                    : "bg-gray-100 text-gray-800"
                            }`}
                          >
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                          <p className="font-bold text-artisan-accent-orange">${order.total_amount.toFixed(2)}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Link
                          href={`/order-confirmation/${order.id}`}
                          className="text-artisan-accent-orange hover:underline text-sm font-medium"
                        >
                          View Details →
                        </Link>
                        {order.status === "delivered" && (
                          <Link
                            href="#"
                            className="text-artisan-accent-orange hover:underline text-sm font-medium ml-4"
                          >
                            Reorder
                          </Link>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card id="wishlist" className="bg-artisan-card-white shadow-lg">
            <CardHeader>
              <CardTitle className="text-artisan-accent-orange flex items-center justify-between">
                My Wishlist
                <span className="text-sm font-normal text-muted-foreground">
                  {wishlistItems.length} {wishlistItems.length === 1 ? "item" : "items"}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {wishlistItems.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground mb-4">Your wishlist is empty. Add some products you love!</p>
                  <Button
                    asChild
                    className="bg-artisan-accent-orange hover:bg-artisan-accent-yellow text-white transition-colors"
                  >
                    <Link href="/products">Browse Products</Link>
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {wishlistItems.map((item) => (
                    <div
                      key={item.id}
                      className="relative group overflow-hidden rounded-lg border border-artisan-soft-gray bg-artisan-card-white text-foreground shadow-sm hover:shadow-md transition-shadow"
                    >
                      <Link href={`/products/${item.products.id}`} className="absolute inset-0 z-10">
                        <span className="sr-only">View {item.products.name}</span>
                      </Link>
                      <div className="relative h-32 overflow-hidden">
                        <Image
                          src={sanitizeImageSrc(item.products.image_url, "/placeholder.svg?height=200&width=200")}
                          alt={item.products.name}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-3">
                        <h3 className="text-base font-semibold text-artisan-text-primary line-clamp-1 mb-1">
                          {item.products.name}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{item.products.description}</p>
                        <p className="text-sm font-bold text-artisan-accent-orange">
                          ${item.products.price.toFixed(2)}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-2 right-2 text-muted-foreground hover:text-red-500 hover:bg-white/80 z-20 rounded-full"
                        onClick={(e) => {
                          e.preventDefault()
                          handleRemoveWishlistItem(item.products.id)
                        }}
                        disabled={isPending}
                      >
                        <X className="h-4 w-4" />
                        <span className="sr-only">Remove from wishlist</span>
                      </Button>
                    </div>
                  ))}
                </div>
              )}
              {wishlistItems.length > 0 && (
                <div className="mt-6 text-center">
                  <Link href="/products" className="text-artisan-accent-orange hover:underline font-medium">
                    Browse More Products →
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
