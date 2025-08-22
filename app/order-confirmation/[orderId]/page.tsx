import { createClient } from "@/lib/supabase/server"
import { notFound, redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Package, Truck, Calendar, MapPin } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

interface OrderConfirmationPageProps {
  params: Promise<{ orderId: string }>
}

export default async function OrderConfirmationPage({ params }: OrderConfirmationPageProps) {
  const { orderId } = await params
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/signin")
  }

  // Fetch order details
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .select("*")
    .eq("id", orderId)
    .eq("user_id", user.id)
    .single()

  if (orderError || !order) {
    notFound()
  }

  // Fetch order items
  const { data: orderItems, error: itemsError } = await supabase
    .from("order_items")
    .select("*, products(*)")
    .eq("order_id", orderId)

  if (itemsError) {
    console.error("Error fetching order items:", itemsError)
  }

  const estimatedDelivery = new Date(order.created_at)
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 7) // 7 days from order date

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <div className="max-w-4xl mx-auto">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-artisan-text-primary mb-2">Order Confirmed!</h1>
          <p className="text-lg text-muted-foreground">
            Thank you for your purchase from Artisan Axis. Your order has been successfully placed.
          </p>
        </div>

        {/* Order Details */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-artisan-card-white shadow-lg">
            <CardHeader>
              <CardTitle className="text-artisan-accent-orange flex items-center gap-2">
                <Package className="h-5 w-5" />
                Order Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Order Number</p>
                <p className="font-bold text-lg text-artisan-text-primary">#{order.id.slice(0, 8).toUpperCase()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Order Date</p>
                <p className="font-medium">
                  {new Date(order.created_at).toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Amount</p>
                <p className="font-bold text-xl text-artisan-accent-orange">${order.total_amount.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-artisan-card-white shadow-lg">
            <CardHeader>
              <CardTitle className="text-artisan-accent-orange flex items-center gap-2">
                <Truck className="h-5 w-5" />
                Delivery Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
                <div>
                  <p className="text-sm text-muted-foreground">Shipping Address</p>
                  <div className="font-medium">
                    <p>{order.shipping_address.fullName}</p>
                    <p>{order.shipping_address.address}</p>
                    <p>
                      {order.shipping_address.city}, {order.shipping_address.state} {order.shipping_address.zipCode}
                    </p>
                    <p>{order.shipping_address.country}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Estimated Delivery</p>
                  <p className="font-medium text-artisan-accent-orange">
                    {estimatedDelivery.toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Order Items */}
        <Card className="bg-artisan-card-white shadow-lg mb-8">
          <CardHeader>
            <CardTitle className="text-artisan-accent-orange">Items Ordered</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {orderItems?.map((item) => (
                <div key={item.id} className="flex items-center gap-4 p-4 border border-artisan-soft-gray rounded-lg">
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden">
                    <Image
                      src={item.products.image_url || "/placeholder.svg?height=64&width=64"}
                      alt={item.products.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-artisan-text-primary">{item.products.name}</h3>
                    <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                    <p className="text-sm text-muted-foreground">Price: ${item.price_at_purchase.toFixed(2)} each</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-artisan-text-primary">
                      ${(item.price_at_purchase * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            className="bg-artisan-accent-orange hover:bg-artisan-accent-yellow text-white px-8 py-3 rounded-full transition-colors"
          >
            <Link href="/profile#orders">Track Your Order</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-artisan-accent-orange text-artisan-accent-orange hover:bg-artisan-accent-orange hover:text-white px-8 py-3 rounded-full bg-transparent transition-colors"
          >
            <Link href="/products">Continue Shopping</Link>
          </Button>
        </div>

        {/* Additional Information */}
        <div className="mt-12 p-6 bg-artisan-bg-light rounded-lg">
          <h3 className="font-semibold text-artisan-text-primary mb-4">What happens next?</h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-artisan-accent-orange text-white rounded-full flex items-center justify-center text-xs font-bold">
                1
              </div>
              <div>
                <p className="font-medium">Order Processing</p>
                <p className="text-muted-foreground">We'll prepare your items with care</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-artisan-accent-orange text-white rounded-full flex items-center justify-center text-xs font-bold">
                2
              </div>
              <div>
                <p className="font-medium">Shipping</p>
                <p className="text-muted-foreground">Your order will be shipped within 2-3 business days</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-artisan-accent-orange text-white rounded-full flex items-center justify-center text-xs font-bold">
                3
              </div>
              <div>
                <p className="font-medium">Delivery</p>
                <p className="text-muted-foreground">Enjoy your handcrafted treasures!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
