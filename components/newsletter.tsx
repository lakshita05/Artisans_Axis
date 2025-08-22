"use client"

import type React from "react"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { subscribeToNewsletterAction } from "@/app/actions"
import { Mail, CheckCircle, AlertCircle, Send, Gift } from "lucide-react"

export default function Newsletter() {
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage("")
    setIsSubmitting(true)
    setIsSuccess(false)

    if (!email) {
      setMessage("Please enter your email address.")
      setIsSubmitting(false)
      return
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setMessage("Please enter a valid email address.")
      setIsSubmitting(false)
      return
    }

    const { success, error } = await subscribeToNewsletterAction(email)

    if (success) {
      setMessage("Welcome to the Artisan Axis family! Check your inbox for a special welcome offer.")
      setIsSuccess(true)
      setEmail("")
    } else {
      if (error?.includes("duplicate key")) {
        setMessage("You're already part of our community! Thank you for your continued support.")
        setIsSuccess(true)
      } else {
        setMessage(error || "Failed to subscribe. Please try again.")
      }
    }
    setIsSubmitting(false)
  }

  return (
    <section className="bg-gradient-to-br from-artisan-accent-orange via-artisan-accent-orange to-artisan-accent-yellow py-12 sm:py-16 md:py-20 lg:py-24 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-16 h-16 sm:w-20 sm:h-20 border-2 border-white rounded-full"></div>
        <div className="absolute top-32 right-20 w-12 h-12 sm:w-16 sm:h-16 border-2 border-white rounded-full"></div>
        <div className="absolute bottom-20 left-32 w-8 h-8 sm:w-12 sm:h-12 border-2 border-white rounded-full"></div>
        <div className="absolute bottom-32 right-10 w-20 h-20 sm:w-24 sm:h-24 border-2 border-white rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2 mb-4 sm:mb-6">
            <Gift className="h-3 w-3 sm:h-4 sm:w-4" />
            <span className="text-xs sm:text-sm font-medium">Exclusive Offers & Stories</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 leading-tight">
            Join the Artisan Axis Community
          </h2>

          <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 opacity-90 leading-relaxed max-w-3xl mx-auto px-4">
            Subscribe to our newsletter for exclusive updates, new product launches, behind-the-scenes artisan stories,
            and special offers delivered straight to your inbox. Plus, get 10% off your first order!
          </p>

          <form onSubmit={handleSubmit} className="max-w-lg mx-auto mb-6 sm:mb-8 px-4">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-white/70" />
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 pl-10 sm:pl-12 pr-4 py-3 sm:py-3 rounded-full border-2 border-white/30 bg-white/20 text-white placeholder:text-white/70 focus:outline-none focus:ring-2 focus:ring-white focus:border-white backdrop-blur-sm text-sm sm:text-base"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isSubmitting}
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="bg-white hover:bg-gray-100 text-artisan-accent-orange px-6 sm:px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:shadow-lg transform hover:scale-105 flex items-center justify-center gap-2 text-sm sm:text-base"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-artisan-accent-orange border-t-transparent rounded-full animate-spin"></div>
                    <span className="hidden sm:inline">Subscribing...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Subscribe</span>
                  </>
                )}
              </Button>
            </div>
          </form>

          {message && (
            <div
              className={`max-w-lg mx-auto p-3 sm:p-4 rounded-lg flex items-center gap-3 mb-6 sm:mb-8 mx-4 ${
                isSuccess
                  ? "bg-green-500/20 text-green-100 border border-green-400/30"
                  : "bg-red-500/20 text-red-100 border border-red-400/30"
              }`}
            >
              {isSuccess ? (
                <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
              )}
              <p className="text-xs sm:text-sm">{message}</p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-white/20 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold mb-2">10K+</div>
              <div className="text-xs sm:text-sm opacity-80">Community Members</div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold mb-2">Weekly</div>
              <div className="text-xs sm:text-sm opacity-80">Artisan Stories</div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold mb-2">10%</div>
              <div className="text-xs sm:text-sm opacity-80">First Order Discount</div>
            </div>
          </div>

          <p className="text-xs mt-4 sm:mt-6 opacity-75 px-4">
            Join over 10,000 craft enthusiasts who trust Artisan Axis for authentic handmade products. Unsubscribe
            anytime.
          </p>
        </div>
      </div>
    </section>
  )
}
