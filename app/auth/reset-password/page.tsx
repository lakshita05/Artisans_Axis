"use client"

import type React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter, useSearchParams } from "next/navigation"
import { Eye, EyeOff, ArrowLeft, CheckCircle, AlertCircle, Shield, Lock } from "lucide-react"

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [isValidSession, setIsValidSession] = useState(false)
  const [isCheckingSession, setIsCheckingSession] = useState(true)
  const [success, setSuccess] = useState(false)
  const [passwordStrength, setPasswordStrength] = useState<{
    score: number
    feedback: string[]
  }>({ score: 0, feedback: [] })
  const router = useRouter()
  const searchParams = useSearchParams()
  const supabase = createClient()

  // Password strength checker
  const checkPasswordStrength = (password: string) => {
    const feedback: string[] = []
    let score = 0

    if (password.length >= 8) {
      score += 1
    } else {
      feedback.push("Use at least 8 characters")
    }

    if (/[a-z]/.test(password)) {
      score += 1
    } else {
      feedback.push("Include lowercase letters")
    }

    if (/[A-Z]/.test(password)) {
      score += 1
    } else {
      feedback.push("Include uppercase letters")
    }

    if (/\d/.test(password)) {
      score += 1
    } else {
      feedback.push("Include numbers")
    }

    if (/[^a-zA-Z0-9]/.test(password)) {
      score += 1
    } else {
      feedback.push("Include special characters")
    }

    return { score, feedback }
  }

  useEffect(() => {
    if (password) {
      setPasswordStrength(checkPasswordStrength(password))
    } else {
      setPasswordStrength({ score: 0, feedback: [] })
    }
  }, [password])

  useEffect(() => {
    const checkAndSetSession = async () => {
      setIsCheckingSession(true)

      try {
        // Check current session first
        const { data: sessionData, error: sessionError } = await supabase.auth.getSession()

        if (sessionError) {
          console.error("Session error:", sessionError)
          setError(`Session error: ${sessionError.message}`)
          setIsCheckingSession(false)
          return
        }

        if (sessionData.session) {
          console.log("Valid session found")
          setIsValidSession(true)
          setIsCheckingSession(false)
          return
        }

        // Try to handle the auth callback from URL
        const fragment = window.location.hash
        const query = window.location.search

        console.log("Fragment:", fragment)
        console.log("Query:", query)

        // Check for tokens in URL fragment (common for auth callbacks)
        if (fragment) {
          const params = new URLSearchParams(fragment.substring(1))
          const accessToken = params.get("access_token")
          const refreshToken = params.get("refresh_token")
          const type = params.get("type")

          if (accessToken && type === "recovery") {
            console.log("Found tokens in fragment, setting session...")
            const { data, error } = await supabase.auth.setSession({
              access_token: accessToken,
              refresh_token: refreshToken || "",
            })

            if (error) {
              console.error("Error setting session from fragment:", error)
              setError(`Failed to verify reset link: ${error.message}`)
            } else if (data.session) {
              console.log("Session set successfully from fragment")
              setIsValidSession(true)
              // Clean up URL
              window.history.replaceState({}, document.title, "/auth/reset-password")
            }
          }
        }

        // Check for tokens in query parameters
        const accessToken = searchParams.get("access_token")
        const refreshToken = searchParams.get("refresh_token")
        const type = searchParams.get("type")

        if (accessToken && type === "recovery") {
          console.log("Found tokens in query params, setting session...")
          const { data, error } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken || "",
          })

          if (error) {
            console.error("Error setting session from query:", error)
            setError(`Failed to verify reset link: ${error.message}`)
          } else if (data.session) {
            console.log("Session set successfully from query")
            setIsValidSession(true)
            // Clean up URL
            window.history.replaceState({}, document.title, "/auth/reset-password")
          }
        }

        // If no tokens found anywhere
        if (!accessToken && !fragment.includes("access_token")) {
          setError("No reset tokens found in URL. Please click the reset link from your email again.")
        }
      } catch (err) {
        console.error("Session check error:", err)
        setError(`An error occurred: ${err instanceof Error ? err.message : "Unknown error"}`)
      } finally {
        setIsCheckingSession(false)
      }
    }

    // Add a small delay to ensure the component is mounted
    const timer = setTimeout(checkAndSetSession, 100)
    return () => clearTimeout(timer)
  }, [supabase, searchParams])

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    // Validation
    if (password !== confirmPassword) {
      setError("Passwords do not match")
      setLoading(false)
      return
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long")
      setLoading(false)
      return
    }

    if (passwordStrength.score < 2) {
      setError("Password is too weak. Please follow the strength requirements.")
      setLoading(false)
      return
    }

    try {
      const { error } = await supabase.auth.updateUser({
        password: password,
      })

      if (error) {
        setError(error.message)
      } else {
        setSuccess(true)
        // Redirect to sign in after 3 seconds
        setTimeout(() => {
          router.push(
            "/auth/signin?message=Password%20updated%20successfully!%20Please%20sign%20in%20with%20your%20new%20password.",
          )
        }, 3000)
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  // Loading state while checking session
  if (isCheckingSession) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] bg-artisan-bg-light">
        <div className="mx-auto grid w-[400px] gap-6 p-6 rounded-lg shadow-lg bg-artisan-card-white">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-artisan-accent-orange mx-auto mb-4"></div>
            <p className="text-muted-foreground mb-2">Verifying reset link...</p>
            <p className="text-xs text-gray-500">This may take a few seconds</p>
          </div>
        </div>
      </div>
    )
  }

  // Success state
  if (success) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] bg-artisan-bg-light">
        <div className="mx-auto grid w-[400px] gap-6 p-6 rounded-lg shadow-lg bg-artisan-card-white">
          <div className="text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-artisan-text-primary mb-2">Password Updated!</h1>
            <p className="text-muted-foreground mb-4">
              Your password has been successfully updated. You will be redirected to the sign in page in a few seconds.
            </p>
            <div className="bg-green-50 p-3 rounded-md mb-4">
              <p className="text-sm text-green-800">
                You can now sign in with your new password. For security, you'll need to sign in again on all devices.
              </p>
            </div>
            <Link
              href="/auth/signin"
              className="inline-flex items-center gap-2 text-artisan-accent-orange hover:text-artisan-accent-yellow transition-colors"
            >
              Continue to Sign In
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // Invalid session state
  if (!isValidSession) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] bg-artisan-bg-light">
        <div className="mx-auto grid w-[450px] gap-6 p-6 rounded-lg shadow-lg bg-artisan-card-white">
          <div className="text-center">
            <Shield className="h-16 w-16 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-artisan-text-primary mb-4">Reset Link Issue</h1>
            <p className="text-muted-foreground mb-6">
              Unable to verify the password reset link. This could be because:
            </p>
            <div className="bg-red-50 p-4 rounded-md mb-6 text-left">
              <ul className="text-sm text-red-800 space-y-1">
                <li>• The link has expired (links expire after 1 hour)</li>
                <li>• The link has already been used</li>
                <li>• The link was copied incorrectly</li>
                <li>• There's a configuration issue</li>
              </ul>
            </div>
            {error && (
              <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-md mb-4">
                <AlertCircle className="h-4 w-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}
            <div className="flex flex-col gap-3">
              <Button asChild className="w-full bg-artisan-accent-orange hover:bg-artisan-accent-yellow">
                <Link href="/auth/forgot-password">Request New Reset Link</Link>
              </Button>
              <Button variant="outline" asChild className="w-full bg-transparent">
                <Link href="/auth/signin">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Sign In
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Main reset password form
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-64px)] bg-artisan-bg-light">
      <div className="mx-auto grid w-[450px] gap-6 p-6 rounded-lg shadow-lg bg-artisan-card-white">
        <div className="text-center">
          <Lock className="h-12 w-12 text-artisan-accent-orange mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-artisan-text-primary">Set New Password</h1>
          <p className="text-balance text-muted-foreground">Choose a strong password for your account</p>
        </div>

        <form onSubmit={handleResetPassword} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="password">New Password</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter new password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pr-10"
                minLength={6}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {/* Password Strength Indicator */}
            {password && (
              <div className="mt-2">
                <div className="flex gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <div
                      key={level}
                      className={`h-1 flex-1 rounded ${
                        level <= passwordStrength.score
                          ? passwordStrength.score <= 2
                            ? "bg-red-500"
                            : passwordStrength.score <= 3
                              ? "bg-yellow-500"
                              : "bg-green-500"
                          : "bg-gray-200"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  Password strength:{" "}
                  {passwordStrength.score <= 2 ? "Weak" : passwordStrength.score <= 3 ? "Medium" : "Strong"}
                </p>
                {passwordStrength.feedback.length > 0 && (
                  <ul className="text-xs text-gray-600 mt-1 space-y-0.5">
                    {passwordStrength.feedback.map((item, index) => (
                      <li key={index}>• {item}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="confirmPassword">Confirm New Password</Label>
            <div className="relative">
              <Input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm new password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="pr-10"
                minLength={6}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
              >
                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {confirmPassword && password !== confirmPassword && (
              <p className="text-xs text-red-500">Passwords do not match</p>
            )}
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
            disabled={loading || password !== confirmPassword || passwordStrength.score < 2}
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Updating Password...
              </div>
            ) : (
              "Update Password"
            )}
          </Button>
        </form>

        <div className="text-center text-sm">
          <Link
            href="/auth/signin"
            className="underline text-artisan-accent-orange hover:text-artisan-accent-yellow transition-colors"
          >
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  )
}
