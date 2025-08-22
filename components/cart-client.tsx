"use client"

import { useState, useEffect, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ShoppingCart, Minus, Plus, X, Truck, Shield, RotateCcw } from "lucide-react"
import Image from "next/image"
import { sanitizeImageSrc } from "@/lib/utils"
import type { CartItem } from "@/lib/db"
import { updateCartItemQuantityAction, removeCartItemAction } from "@/app/actions"

interface CartClientProps {
  initialCartItems: CartItem[]
  userId: string
}

export default function CartClient({ initialCartItems, userId }: CartClientProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCartItems)
  const [isPending, startTransition] = useTransition()
  const router = useRouter()
  const [localError, setLocalError] = useState<string | null>(null)

  useEffect(() => {
    setCartItems(initialCartItems)
  }, [initialCartItems])

  const handleUpdateQuantity = async (productId: string, newQuantity: number) => {
    setLocalError(null)
    startTransition(async () => {
      const result = await updateCartItemQuantityAction(userId, productId, newQuantity)
      if (result.success) {
        setCartItems((prevItems) =>
          prevItems
            .map((item) => (item.products.id === productId ? { ...item, quantity: newQuantity } : item))
            .filter((item) => item.quantity > 0),
        )
        router.refresh()
      } else {
        setLocalError(result.message)
      }
    })
  }

  const handleRemoveItem = async (productId: string) => {
    setLocalError(null)
    startTransition(async () => {
      const result = await removeCartItemAction(userId, productId)
      if (result.success) {
        setCartItems((prevItems) => prevItems.filter((item) => item.products.id !== productId))
        router.refresh()
      } else {
        setLocalError(result.message)
      }
    })
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.products.price * item.quantity, 0)
  const shipping = cartItems.length > 0 ? 5.0 : 0
  const tax = subtotal * 0.08 // 8% tax
  const total = subtotal + shipping + tax

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center bg-artisan-card-white rounded-lg shadow-lg">
        <ShoppingCart className="h-20 w-20 text-muted-foreground mb-6" />
        <p className="text-xl text-muted-foreground mb-4">Your cart is empty.</p>
        <p className="text-muted-foreground mb-6">
          Discover our beautiful handcrafted products and add them to your cart.
        </p>
        <Button
          asChild
          className="bg-artisan-accent-orange hover:bg-artisan-accent-yellow text-white transition-colors"
        >
          <Link href="/products">Start Shopping</Link>
        </Button>
      </div>
    )
  }

  return (
    <>
      {localError && (
        <div className="text-center text-red-500 mb-4 p-4 bg-red-50 rounded-lg">
          <p>{localError}</p>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-artisan-card-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-artisan-accent-orange">
                Shopping Cart ({cartItems.length} {cartItems.length === 1 ? "item" : "items"})
              </h2>
              <Button
                asChild
                variant="outline"
                className="border-artisan-accent-orange text-artisan-accent-orange hover:bg-artisan-accent-orange hover:text-white transition-colors bg-transparent"
              >
                <Link href="/products">Continue Shopping</Link>
              </Button>
            </div>

            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-4 border-b border-artisan-soft-gray pb-6 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden shadow-sm">
                      <Image
                        src={sanitizeImageSrc(item.products.image_url, "/placeholder.svg?height=96&width=96")}
                        alt={item.products.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-artisan-text-primary text-lg mb-1 truncate">
                        {item.products.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{item.products.description}</p>
                      <p className="text-sm text-muted-foreground">Material: {item.products.material}</p>
                      <p className="text-lg font-bold text-artisan-accent-orange mt-2">
                        ${item.products.price.toFixed(2)} each
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
                    <div className="flex items-center gap-3">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 border-artisan-soft-gray text-artisan-text-primary hover:bg-artisan-soft-gray bg-transparent"
                        onClick={() => handleUpdateQuantity(item.products.id, item.quantity - 1)}
                        disabled={isPending || item.quantity <= 1}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="font-medium text-lg min-w-[2rem] text-center">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 border-artisan-soft-gray text-artisan-text-primary hover:bg-artisan-soft-gray bg-transparent"
                        onClick={() => handleUpdateQuantity(item.products.id, item.quantity + 1)}
                        disabled={isPending || item.quantity >= item.products.stock_quantity}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="text-right">
                      <p className="font-bold text-lg text-artisan-text-primary">
                        ${(item.products.price * item.quantity).toFixed(2)}
                      </p>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-500 hover:text-red-700 hover:bg-red-50 mt-1"
                        onClick={() => handleRemoveItem(item.products.id)}
                        disabled={isPending}
                      >
                        <X className="h-4 w-4 mr-1" />
                        Remove
                      </Button>
                    </div>
                  </div>

                  {item.quantity >= item.products.stock_quantity && (
                    <p className="text-xs text-red-500 w-full">Maximum stock quantity reached</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Trust Badges */}
          <div className="bg-artisan-card-white p-6 rounded-lg shadow-lg">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="flex flex-col items-center gap-2">
                <Truck className="h-8 w-8 text-artisan-accent-orange" />
                <p className="text-sm font-medium text-artisan-text-primary">Free Shipping</p>
                <p className="text-xs text-muted-foreground">On orders over $50</p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Shield className="h-8 w-8 text-artisan-accent-orange" />
                <p className="text-sm font-medium text-artisan-text-primary">Secure Payment</p>
                <p className="text-xs text-muted-foreground">SSL encrypted checkout</p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <RotateCcw className="h-8 w-8 text-artisan-accent-orange" />
                <p className="text-sm font-medium text-artisan-text-primary">Easy Returns</p>
                <p className="text-xs text-muted-foreground">30-day return policy</p>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-artisan-card-white p-6 rounded-lg shadow-lg sticky top-4">
            <h2 className="text-2xl font-semibold mb-6 text-artisan-accent-orange">Order Summary</h2>

            <div className="space-y-4 text-muted-foreground">
              <div className="flex justify-between">
                <span>Subtotal ({cartItems.length} items)</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-artisan-soft-gray pt-4">
                <div className="flex justify-between font-bold text-xl text-artisan-text-primary">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <Button
              asChild
              className="w-full mt-6 bg-artisan-accent-orange hover:bg-artisan-accent-yellow text-white transition-colors py-3 text-lg font-semibold"
              disabled={cartItems.length === 0 || isPending}
            >
              <Link href="/checkout">Proceed to Checkout</Link>
            </Button>

            <p className="text-xs text-muted-foreground text-center mt-4">
              Secure checkout powered by industry-standard encryption
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
