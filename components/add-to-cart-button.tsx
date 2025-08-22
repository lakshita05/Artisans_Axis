"use client"

import { useActionState, useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"
import { addToCartAction } from "@/app/actions"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

interface AddToCartButtonProps {
  productId: string
  initialQuantity?: number
  className?: string
  variant?: "default" | "outline" | "ghost" | "link" | "destructive" | "secondary" | "success" | null | undefined
  size?: "default" | "sm" | "lg" | "icon" | null | undefined
  showText?: boolean
  children?: React.ReactNode
}

export function AddToCartButton({
  productId,
  initialQuantity = 1,
  className,
  variant,
  size,
  showText = true,
  children,
}: AddToCartButtonProps) {
  const supabase = createClient()
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [state, formAction, isPending] = useActionState(
    async (prevState: any, formData: FormData) => {
      if (!user) {
        return { success: false, message: "Please sign in to add items to your cart." }
      }

      const result = await addToCartAction(user.id, productId, initialQuantity)

      if (result.success) {
        // Trigger cart count update across all tabs/windows
        localStorage.setItem("cart-updated", Date.now().toString())

        // Trigger a custom event for same-tab updates
        window.dispatchEvent(new CustomEvent("cartUpdated"))

        // Refresh the current page to update any cart-related data
        router.refresh()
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

    // Listen for auth state changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null)
    })

    return () => subscription.unsubscribe()
  }, [supabase])

  const handleSignInRedirect = () => {
    const currentPath = window.location.pathname
    router.push(`/auth/signin?redirect=${encodeURIComponent(currentPath)}`)
  }

  if (!user) {
    return (
      <Button onClick={handleSignInRedirect} className={className} variant={variant} size={size}>
        {children || (
          <>
            <ShoppingCart className={`h-4 w-4 ${showText ? "mr-2" : ""}`} />
            {showText && "Sign In to Add"}
            <span className="sr-only">Sign in to add to cart</span>
          </>
        )}
      </Button>
    )
  }

  return (
    <form action={formAction}>
      <Button type="submit" className={className} variant={variant} size={size} disabled={isPending}>
        {children || (
          <>
            <ShoppingCart className={`h-4 w-4 ${showText ? "mr-2" : ""}`} />
            {showText && (isPending ? "Adding..." : "Add to Cart")}
            <span className="sr-only">{isPending ? "Adding to cart..." : "Add to cart"}</span>
          </>
        )}
      </Button>
      {state?.message && showText && (
        <p className={`text-sm mt-2 ${state.success ? "text-green-500" : "text-red-500"}`}>{state.message}</p>
      )}
    </form>
  )
}
