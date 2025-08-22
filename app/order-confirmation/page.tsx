import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"
import Link from "next/link"

export default function OrderConfirmationPage() {
  // In a real app, you would get the order ID from query params or state
  const orderId = "AXIS-123456789"

  return (
    <main className="container mx-auto px-4 py-8 md:py-12 flex-1 flex flex-col items-center justify-center text-center">
      <div className="bg-artisan-card-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6" />
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-artisan-text-primary">Order Confirmed!</h1>
        <p className="text-lg text-muted-foreground mb-6">
          Thank you for your purchase from Artisan Axis. Your order has been successfully placed.
        </p>
        <p className="text-xl font-semibold text-artisan-accent-orange mb-8">
          Order ID: <span className="font-bold">{orderId}</span>
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            className="bg-artisan-accent-orange hover:bg-artisan-accent-yellow text-white px-6 py-3 rounded-full transition-colors"
          >
            <Link href="/profile#orders">Track Order</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-artisan-accent-orange text-artisan-accent-orange hover:bg-artisan-accent-orange hover:text-white px-6 py-3 rounded-full bg-transparent transition-colors"
          >
            <Link href="/products">Return to Shop</Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
