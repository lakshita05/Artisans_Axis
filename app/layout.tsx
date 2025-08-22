import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Artisan Axis - Handcrafted Indian Products",
  description:
    "Discover unique Indian traditional handcrafted items and support local artisans. Shop authentic pottery, paintings, textiles, jewelry and more.",
  keywords: "handcrafted, Indian crafts, artisan, pottery, paintings, textiles, jewelry, traditional, authentic",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={`${inter.className} flex flex-col min-h-screen bg-artisan-bg-light text-foreground`}>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  )
}
