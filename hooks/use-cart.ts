"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { getCartItemsAction } from "@/app/actions"
import type { CartItem } from "@/lib/db"

export function useCart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [cartCount, setCartCount] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const supabase = createClient()

  const fetchCartItems = async (userId: string) => {
    try {
      setIsLoading(true)
      const items = await getCartItemsAction(userId)
      setCartItems(items)

      const totalCount = items.reduce((sum, item) => sum + item.quantity, 0)
      setCartCount(totalCount)
    } catch (error) {
      console.error("Error fetching cart items:", error)
      setCartItems([])
      setCartCount(0)
    } finally {
      setIsLoading(false)
    }
  }

  const refreshCart = async () => {
    if (user) {
      await fetchCartItems(user.id)
    }
  }

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      setUser(user)

      if (user) {
        await fetchCartItems(user.id)
      } else {
        setCartItems([])
        setCartCount(0)
        setIsLoading(false)
      }
    }
    getUser()

    // Listen for auth state changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setUser(session?.user || null)

      if (session?.user) {
        await fetchCartItems(session.user.id)
      } else {
        setCartItems([])
        setCartCount(0)
        setIsLoading(false)
      }
    })

    return () => subscription.unsubscribe()
  }, [supabase])

  // Listen for cart updates
  useEffect(() => {
    const handleCartUpdate = () => {
      if (user) {
        fetchCartItems(user.id)
      }
    }

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "cart-updated" && user) {
        fetchCartItems(user.id)
      }
    }

    window.addEventListener("cartUpdated", handleCartUpdate)
    window.addEventListener("storage", handleStorageChange)

    return () => {
      window.removeEventListener("cartUpdated", handleCartUpdate)
      window.removeEventListener("storage", handleStorageChange)
    }
  }, [user])

  return {
    cartItems,
    cartCount,
    isLoading,
    refreshCart,
  }
}
