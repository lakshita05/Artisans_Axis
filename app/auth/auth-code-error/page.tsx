"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AlertCircle, ArrowLeft, RefreshCw } from "lucide-react"

export default function AuthCodeErrorPage() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-64px)] bg-artisan-bg-light">
      <div className="mx-auto grid w-[400px] gap-6 p-6 rounded-lg shadow-lg bg-artisan-card-white">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-artisan-text-primary mb-2">Authentication Error</h1>
          <p className="text-muted-foreground mb-6">
            There was an error processing your authentication request. This could be due to an expired or invalid link.
          </p>

          <div className="space-y-3">
            <Button asChild className="w-full bg-artisan-accent-orange hover:bg-artisan-accent-yellow">
              <Link href="/auth/forgot-password">
                <RefreshCw className="h-4 w-4 mr-2" />
                Request New Reset Link
              </Link>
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
