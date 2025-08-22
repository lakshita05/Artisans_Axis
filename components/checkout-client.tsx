"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { Lock, CreditCard, Truck, Shield, User, MapPin } from "lucide-react"
import Image from "next/image"
import { sanitizeImageSrc } from "@/lib/utils"
import type { CartItem } from "@/lib/db"
import { createOrderAction } from "@/app/actions"

interface CheckoutClientProps {
  cartItems: CartItem[]
}

export default function CheckoutClient({ cartItems }: CheckoutClientProps) {
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [sameAsShipping, setSameAsShipping] = useState(true)
  const router = useRouter()

  // Calculate order totals
  const subtotal = cartItems.reduce((sum, item) => sum + item.products.price * item.quantity, 0)
  const shipping = subtotal >= 50 ? 0 : 5.0 // Free shipping over $50
  const tax = subtotal * 0.08 // 8% tax
  const total = subtotal + shipping + tax

  const handleSubmit = async (formData: FormData) => {
    setError(null)
    startTransition(async () => {
      // Copy shipping address to billing if same as shipping is checked
      if (sameAsShipping) {
        formData.set("billingFullName", formData.get("fullName") as string)
        formData.set("billingAddress", formData.get("address") as string)
        formData.set("billingCity", formData.get("city") as string)
        formData.set("billingState", formData.get("state") as string)
        formData.set("billingZipCode", formData.get("zipCode") as string)
        formData.set("billingCountry", formData.get("country") as string)
      }

      const result = await createOrderAction(formData)
      if (result.success && result.orderId) {
        router.push(`/order-confirmation/${result.orderId}`)
      } else {
        setError(result.message)
      }
    })
  }

  return (
    <form action={handleSubmit} className="grid lg:grid-cols-3 gap-8">
      {/* Checkout Form */}
      <div className="lg:col-span-2 space-y-6">
        {/* Contact Information */}
        <Card className="bg-artisan-card-white shadow-lg">
          <CardHeader>
            <CardTitle className="text-artisan-accent-orange flex items-center gap-2">
              <User className="h-5 w-5" />
              Contact Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="email" className="text-sm font-medium">
                  Email Address *
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john.doe@example.com"
                  required
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="phone" className="text-sm font-medium">
                  Phone Number *
                </Label>
                <Input id="phone" name="phone" type="tel" placeholder="+1 (555) 123-4567" required className="mt-1" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Shipping Address */}
        <Card className="bg-artisan-card-white shadow-lg">
          <CardHeader>
            <CardTitle className="text-artisan-accent-orange flex items-center gap-2">
              <Truck className="h-5 w-5" />
              Shipping Address
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="fullName" className="text-sm font-medium">
                  Full Name *
                </Label>
                <Input id="fullName" name="fullName" placeholder="John Doe" required className="mt-1" />
              </div>
              <div>
                <Label htmlFor="company" className="text-sm font-medium">
                  Company (Optional)
                </Label>
                <Input id="company" name="company" placeholder="Company Name" className="mt-1" />
              </div>
            </div>
            <div>
              <Label htmlFor="address" className="text-sm font-medium">
                Street Address *
              </Label>
              <Input id="address" name="address" placeholder="123 Artisan Lane" required className="mt-1" />
            </div>
            <div>
              <Label htmlFor="address2" className="text-sm font-medium">
                Apartment, suite, etc. (Optional)
              </Label>
              <Input id="address2" name="address2" placeholder="Apt 4B" className="mt-1" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="city" className="text-sm font-medium">
                  City *
                </Label>
                <Input id="city" name="city" placeholder="Craft City" required className="mt-1" />
              </div>
              <div>
                <Label htmlFor="state" className="text-sm font-medium">
                  State/Province *
                </Label>
                <Input id="state" name="state" placeholder="State" required className="mt-1" />
              </div>
              <div>
                <Label htmlFor="zipCode" className="text-sm font-medium">
                  ZIP/Postal Code *
                </Label>
                <Input id="zipCode" name="zipCode" placeholder="12345" required className="mt-1" />
              </div>
            </div>
            <div>
              <Label htmlFor="country" className="text-sm font-medium">
                Country *
              </Label>
              <Input id="country" name="country" placeholder="United States" required className="mt-1" />
            </div>
          </CardContent>
        </Card>

        {/* Billing Address */}
        <Card className="bg-artisan-card-white shadow-lg">
          <CardHeader>
            <CardTitle className="text-artisan-accent-orange flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Billing Address
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="sameAsShipping"
                checked={sameAsShipping}
                onCheckedChange={(checked) => setSameAsShipping(checked as boolean)}
              />
              <Label htmlFor="sameAsShipping" className="text-sm font-medium">
                Same as shipping address
              </Label>
            </div>

            {!sameAsShipping && (
              <div className="space-y-4 pt-4 border-t border-artisan-soft-gray">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="billingFullName" className="text-sm font-medium">
                      Full Name *
                    </Label>
                    <Input
                      id="billingFullName"
                      name="billingFullName"
                      placeholder="John Doe"
                      required={!sameAsShipping}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="billingCompany" className="text-sm font-medium">
                      Company (Optional)
                    </Label>
                    <Input id="billingCompany" name="billingCompany" placeholder="Company Name" className="mt-1" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="billingAddress" className="text-sm font-medium">
                    Street Address *
                  </Label>
                  <Input
                    id="billingAddress"
                    name="billingAddress"
                    placeholder="123 Billing Lane"
                    required={!sameAsShipping}
                    className="mt-1"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="billingCity" className="text-sm font-medium">
                      City *
                    </Label>
                    <Input
                      id="billingCity"
                      name="billingCity"
                      placeholder="Billing City"
                      required={!sameAsShipping}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="billingState" className="text-sm font-medium">
                      State/Province *
                    </Label>
                    <Input
                      id="billingState"
                      name="billingState"
                      placeholder="State"
                      required={!sameAsShipping}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="billingZipCode" className="text-sm font-medium">
                      ZIP/Postal Code *
                    </Label>
                    <Input
                      id="billingZipCode"
                      name="billingZipCode"
                      placeholder="12345"
                      required={!sameAsShipping}
                      className="mt-1"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="billingCountry" className="text-sm font-medium">
                    Country *
                  </Label>
                  <Input
                    id="billingCountry"
                    name="billingCountry"
                    placeholder="United States"
                    required={!sameAsShipping}
                    className="mt-1"
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Payment Information */}
        <Card className="bg-artisan-card-white shadow-lg">
          <CardHeader>
            <CardTitle className="text-artisan-accent-orange flex items-center gap-2">
              <Lock className="h-5 w-5" />
              Payment Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="cardNumber" className="text-sm font-medium">
                Card Number *
              </Label>
              <Input
                id="cardNumber"
                name="cardNumber"
                placeholder="1234 5678 9012 3456"
                required
                maxLength={19}
                className="mt-1"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="expMonth" className="text-sm font-medium">
                  Exp. Month *
                </Label>
                <Input id="expMonth" name="expMonth" placeholder="MM" required maxLength={2} className="mt-1" />
              </div>
              <div>
                <Label htmlFor="expYear" className="text-sm font-medium">
                  Exp. Year *
                </Label>
                <Input id="expYear" name="expYear" placeholder="YY" required maxLength={2} className="mt-1" />
              </div>
              <div>
                <Label htmlFor="cvv" className="text-sm font-medium">
                  CVV *
                </Label>
                <Input id="cvv" name="cvv" placeholder="123" required maxLength={4} className="mt-1" />
              </div>
            </div>
            <div>
              <Label htmlFor="cardName" className="text-sm font-medium">
                Name on Card *
              </Label>
              <Input id="cardName" name="cardName" placeholder="John Doe" required className="mt-1" />
            </div>

            <div className="flex items-center gap-2 p-4 bg-green-50 rounded-lg border border-green-200">
              <Shield className="h-5 w-5 text-green-600" />
              <p className="text-sm text-green-800">Your payment information is encrypted and secure</p>
            </div>
          </CardContent>
        </Card>

        {/* Error Display */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800 font-medium">Error: {error}</p>
          </div>
        )}
      </div>

      {/* Order Summary */}
      <div className="lg:col-span-1">
        <Card className="bg-artisan-card-white shadow-lg sticky top-4">
          <CardHeader>
            <CardTitle className="text-artisan-accent-orange flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Order Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Order Items */}
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center gap-3 p-2 border border-artisan-soft-gray rounded-md">
                  <div className="relative w-12 h-12 rounded-md overflow-hidden flex-shrink-0">
                    <Image
                      src={sanitizeImageSrc(item.products.image_url, "/placeholder.svg?height=48&width=48")}
                      alt={item.products.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-artisan-text-primary truncate">{item.products.name}</p>
                    <p className="text-xs text-muted-foreground">
                      Qty: {item.quantity} × ${item.products.price.toFixed(2)}
                    </p>
                  </div>
                  <p className="text-sm font-medium text-artisan-text-primary">
                    ${(item.products.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <Separator />

            {/* Price Breakdown */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Subtotal ({cartItems.length} items)</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className={shipping === 0 ? "text-green-600 font-medium" : ""}>
                  {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              {shipping === 0 && subtotal >= 50 && (
                <p className="text-xs text-green-600">🎉 You qualified for free shipping!</p>
              )}
              <div className="flex justify-between">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg text-artisan-text-primary">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Place Order Button */}
            <Button
              type="submit"
              className="w-full bg-artisan-accent-orange hover:bg-artisan-accent-yellow text-white transition-colors py-3 text-lg font-semibold"
              disabled={isPending}
            >
              {isPending ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Processing Order...
                </div>
              ) : (
                `Place Order - $${total.toFixed(2)}`
              )}
            </Button>

            <div className="space-y-2 text-xs text-muted-foreground text-center">
              <p>By placing your order, you agree to our Terms of Service and Privacy Policy.</p>
              <div className="flex items-center justify-center gap-2">
                <Lock className="h-3 w-3" />
                <span>Secure 256-bit SSL encryption</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </form>
  )
}
