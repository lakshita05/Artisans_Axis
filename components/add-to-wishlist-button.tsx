"use client"

import { useActionState, useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"
import { addToWishlistAction } from "@/app/actions" // Updated import path
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

interface AddToWishlistButtonProps {
  productId: string
  className?: string
  variant?: "default" | "outline" | "ghost" | "link" | "destructive" | "secondary" | "success" | null | undefined
  size?: "default" | "sm" | "lg" | "icon" | null | undefined
  showText?: boolean
  children?: React.ReactNode
}

export function AddToWishlistButton({
  productId,
  className,
  variant,
  size,
  showText = true,
  children,
}: AddToWishlistButtonProps) {
  const supabase = createClient()
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [state, formAction, isPending] = useActionState(
    async (prevState: any, formData: FormData) => {
      if (!user) {
        return { success: false, message: "Please sign in to add items to your wishlist." }
      }
      const result = await addToWishlistAction(user.id, productId) // Call the Server Action
      if (result.success) {
        router.refresh() // Revalidate data on profile/wishlist page
      }
      return result
    },
    { success: false, message: "" },
  )

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      setUser(user)
    }
    getUser()
  }, [supabase])

  return (
    <form action={formAction}>
      <Button type="submit" className={className} variant={variant} size={size} disabled={isPending || !user}>
        {children || (
          <>
            <Heart className={`h-4 w-4 ${showText ? "mr-2" : ""}`} />
            {showText && (isPending ? "Adding..." : "Add to Wishlist")}
            <span className="sr-only">{isPending ? "Adding to wishlist..." : "Add to wishlist"}</span>
          </>
        )}
      </Button>
      {state?.message && showText && (
        <p className={`text-sm mt-2 ${state.success ? "text-green-500" : "text-red-500"}`}>{state.message}</p>
      )}
    </form>
  )
}
