"use client"

import type React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { ArrowLeft, Mail, CheckCircle, AlertCircle, Clock } from "lucide-react"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [redirectUrl, setRedirectUrl] = useState("")
  const [emailSent, setEmailSent] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    // Get the current domain for the redirect URL
    if (typeof window !== "undefined") {
      const currentOrigin = window.location.origin
      setRedirectUrl(`${currentOrigin}/auth/reset-password`)
    }
  }, [])

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setMessage(null)

    if (!redirectUrl) {
      setError("Unable to determine redirect URL. Please try again.")
      setLoading(false)
      return
    }

    if (!email) {
      setError("Please enter your email address.")
      setLoading(false)
      return
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.")
      setLoading(false)
      return
    }

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: redirectUrl,
      })

      if (error) {
        setError(error.message)
      } else {
        setEmailSent(true)
        setMessage("Password reset email sent successfully! Please check your inbox and spam folder.")
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (emailSent) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] bg-artisan-bg-light">
        <div className="mx-auto grid w-[450px] gap-6 p-6 rounded-lg shadow-lg bg-artisan-card-white">
          <div className="text-center">
            <Mail className="h-16 w-16 text-artisan-accent-orange mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-artisan-text-primary mb-2">Check Your Email</h1>
            <p className="text-muted-foreground mb-6">
              We've sent a password reset link to <strong>{email}</strong>
            </p>
          </div>

          <div className="bg-blue-50 p-4 rounded-md">
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-blue-800">
                <p className="font-medium mb-1">What to do next:</p>
                <ul className="space-y-1 text-blue-700">
                  <li>• Check your email inbox for the reset link</li>
                  <li>• Don't forget to check your spam/junk folder</li>
                  <li>• Click the link in the email to reset your password</li>
                  <li>• The link will expire in 1 hour for security</li>
                </ul>
              </div>
            </div>
          </div>

          {message && (
            <div className="flex items-center gap-2 text-green-600 text-sm bg-green-50 p-3 rounded-md">
              <CheckCircle className="h-4 w-4 flex-shrink-0" />
              <span>{message}</span>
            </div>
          )}

          <div className="flex flex-col gap-3">
            <Button
              onClick={() => {
                setEmailSent(false)
                setEmail("")
                setMessage(null)
                setError(null)
              }}
              variant="outline"
              className="w-full"
            >
              Send to Different Email
            </Button>
            <Link
              href="/auth/signin"
              className="text-center text-sm text-artisan-accent-orange hover:text-artisan-accent-yellow transition-colors"
            >
              Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-64px)] bg-artisan-bg-light">
      <div className="mx-auto grid w-[400px] gap-6 p-6 rounded-lg shadow-lg bg-artisan-card-white">
        <div className="flex items-center gap-2">
          <Link
            href="/auth/signin"
            className="text-artisan-accent-orange hover:text-artisan-accent-yellow transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <h1 className="text-2xl font-bold text-artisan-text-primary">Reset Password</h1>
        </div>

        <div className="text-sm text-muted-foreground">
          Enter your email address and we'll send you a link to reset your password. The link will bring you back to
          this website where you can set a new password.
        </div>

        <form onSubmit={handleResetPassword} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email address"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-md">
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <Button
            type="submit"
            className="w-full bg-artisan-accent-orange hover:bg-artisan-accent-yellow transition-colors"
            disabled={loading || !redirectUrl}
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Sending Reset Link...
              </div>
            ) : (
              "Send Reset Link"
            )}
          </Button>
        </form>

        <div className="text-center text-sm">
          Remember your password?{" "}
          <Link
            href="/auth/signin"
            className="underline text-artisan-accent-orange hover:text-artisan-accent-yellow transition-colors"
          >
            Sign in
          </Link>
        </div>

        {redirectUrl && (
          <div className="text-xs text-gray-500 text-center">Reset link will redirect to: {redirectUrl}</div>
        )}
      </div>
    </div>
  )
}
