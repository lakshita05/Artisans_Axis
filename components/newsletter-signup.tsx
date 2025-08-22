"use client"

import type React from "react"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { subscribeToNewsletterAction } from "@/app/actions" // Updated import path
import { Mail, CheckCircle, AlertCircle } from "lucide-react"

export default function NewsletterSignup() {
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

    const { success, error } = await subscribeToNewsletterAction(email) // Call the Server Action

    if (success) {
      setMessage("Thank you for subscribing! Welcome to the Artisan Axis community.")
      setIsSuccess(true)
      setEmail("")
    } else {
      if (error?.includes("duplicate key")) {
        setMessage("You're already subscribed to our newsletter!")
      } else {
        setMessage(error || "Failed to subscribe. Please try again.")
      }
    }
    setIsSubmitting(false)
  }

  return (
    <div className="max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/70" />
          <Input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 pl-10 pr-4 py-3 rounded-full border-2 border-white/30 bg-white/20 text-white placeholder:text-white/70 focus:outline-none focus:ring-2 focus:ring-white focus:border-white backdrop-blur-sm"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isSubmitting}
          />
        </div>
        <Button
          type="submit"
          size="lg"
          className="bg-white hover:bg-white/90 text-artisan-accent-orange px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:shadow-lg transform hover:scale-105"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Subscribing..." : "Subscribe"}
        </Button>
      </form>

      {message && (
        <div
          className={`mt-4 p-3 rounded-lg flex items-center gap-2 ${
            isSuccess
              ? "bg-green-500/20 text-green-100 border border-green-400/30"
              : "bg-red-500/20 text-red-100 border border-red-400/30"
          }`}
        >
          {isSuccess ? (
            <CheckCircle className="h-5 w-5 flex-shrink-0" />
          ) : (
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
          )}
          <p className="text-sm">{message}</p>
        </div>
      )}
    </div>
  )
}
