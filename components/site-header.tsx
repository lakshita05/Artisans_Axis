"use client"

import { DropdownMenuLabel } from "@/components/ui/dropdown-menu"
import Link from "next/link"
import { Mountain, Search, ShoppingCart, User, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { usePathname, useRouter } from "next/navigation"

export default function SiteHeader() {
  const [user, setUser] = useState<any>(null)
  const [cartCount, setCartCount] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const supabase = createClient()
  const router = useRouter()
  const pathname = usePathname()

  const fetchCartCount = async (userId: string) => {
    try {
      const { data, error } = await supabase.from("cart_items").select("quantity").eq("user_id", userId)

      if (error) {
        console.error("Error fetching cart count:", error)
        return
      }

      const totalCount = data?.reduce((sum, item) => sum + item.quantity, 0) || 0
      setCartCount(totalCount)
    } catch (error) {
      console.error("Error calculating cart count:", error)
    }
  }

  useEffect(() => {
    const getUser = async () => {
      setIsLoading(true)
      const {
        data: { user },
      } = await supabase.auth.getUser()
      setUser(user)

      if (user) {
        await fetchCartCount(user.id)
      } else {
        setCartCount(0)
      }
      setIsLoading(false)
    }
    getUser()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setUser(session?.user || null)

      if (session?.user) {
        await fetchCartCount(session.user.id)
      } else {
        setCartCount(0)
      }
    })

    return () => subscription.unsubscribe()
  }, [supabase])

  // Refresh cart count when navigating to cart or product pages
  useEffect(() => {
    if (user && (pathname === "/cart" || pathname.startsWith("/products"))) {
      fetchCartCount(user.id)
    }
  }, [pathname, user])

  // Listen for storage events to update cart count across tabs
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "cart-updated" && user) {
        fetchCartCount(user.id)
      }
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [user])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    setIsMobileMenuOpen(false)
    router.push("/auth/signin")
  }

  const navLinks = [
    { name: "Shop", href: "/products" },
    { name: "Categories", href: "/categories" },
    { name: "Artisans", href: "/about#artisans" },
    { name: "About", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-artisan-bg-light/95 backdrop-blur supports-[backdrop-filter]:bg-artisan-bg-light/60 text-artisan-text-primary shadow-sm">
      <div className="container flex h-14 sm:h-16 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-artisan-accent-orange hover:text-artisan-accent-yellow transition-colors"
        >
          <Mountain className="h-5 w-5 sm:h-6 sm:w-6" />
          <span className="text-lg sm:text-xl">Artisan Axis</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`hover:text-artisan-accent-orange transition-colors px-2 py-1 rounded-md hover:bg-artisan-accent-orange/10 ${
                pathname === link.href || (link.href === "/about#artisans" && pathname === "/about")
                  ? "text-artisan-accent-orange bg-artisan-accent-orange/10"
                  : ""
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Desktop Search */}
          <div className="relative hidden md:block">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search products..."
              className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[280px] xl:w-[320px] h-9"
            />
          </div>

          {/* Mobile Search Toggle */}
          <Sheet open={isSearchOpen} onOpenChange={setIsSearchOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden h-9 w-9">
                <Search className="h-4 w-4" />
                <span className="sr-only">Search</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="top" className="p-4 bg-artisan-bg-light">
              <SheetHeader>
                <SheetTitle className="text-left">Search Products</SheetTitle>
              </SheetHeader>
              <div className="relative mt-4">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search products..."
                  className="w-full rounded-lg bg-background pl-8"
                />
              </div>
            </SheetContent>
          </Sheet>

          {/* Cart Button */}
          <Button variant="ghost" size="icon" className="relative h-9 w-9">
            <Link href="/cart">
              <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5" />
              <span className="sr-only">Cart</span>
              {!isLoading && cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full bg-artisan-accent-orange text-xs text-white font-medium">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>
          </Button>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full h-9 w-9">
                <User className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="sr-only">User menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{user ? "My Account" : "Guest User"}</p>
                  {user && <p className="text-xs leading-none text-muted-foreground truncate">{user.email}</p>}
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {user ? (
                <>
                  <DropdownMenuItem>
                    <Link href="/profile" className="w-full">
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/profile#orders" className="w-full">
                      Orders
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/profile#wishlist" className="w-full">
                      Wishlist
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut}>Logout</DropdownMenuItem>
                </>
              ) : (
                <>
                  <DropdownMenuItem>
                    <Link href="/auth/signin" className="w-full">
                      Sign In
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/auth/signup" className="w-full">
                      Sign Up
                    </Link>
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Mobile Menu */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden h-9 w-9">
                <Menu className="h-4 w-4" />
                <span className="sr-only">Toggle navigation</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[350px] bg-artisan-bg-light">
              <SheetHeader>
                <SheetTitle className="text-left">
                  <Link
                    href="/"
                    className="flex items-center gap-2 font-bold text-artisan-accent-orange"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Mountain className="h-6 w-6" />
                    <span className="text-xl">Artisan Axis</span>
                  </Link>
                </SheetTitle>
              </SheetHeader>

              <nav className="flex flex-col gap-4 py-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`flex items-center py-3 px-4 text-lg font-medium rounded-lg transition-colors hover:bg-artisan-accent-orange/10 hover:text-artisan-accent-orange ${
                      pathname === link.href || (link.href === "/about#artisans" && pathname === "/about")
                        ? "bg-artisan-accent-orange/10 text-artisan-accent-orange"
                        : ""
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>

              {/* Mobile User Actions */}
              <div className="border-t pt-6 mt-6">
                {user ? (
                  <div className="space-y-3">
                    <div className="px-4 py-2 bg-artisan-soft-gray rounded-lg">
                      <p className="text-sm font-medium">Signed in as</p>
                      <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                    </div>
                    <Link
                      href="/profile"
                      className="flex items-center py-2 px-4 text-base font-medium rounded-lg hover:bg-artisan-accent-orange/10 hover:text-artisan-accent-orange transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      My Profile
                    </Link>
                    <Link
                      href="/profile#orders"
                      className="flex items-center py-2 px-4 text-base font-medium rounded-lg hover:bg-artisan-accent-orange/10 hover:text-artisan-accent-orange transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      My Orders
                    </Link>
                    <Link
                      href="/profile#wishlist"
                      className="flex items-center py-2 px-4 text-base font-medium rounded-lg hover:bg-artisan-accent-orange/10 hover:text-artisan-accent-orange transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Wishlist
                    </Link>
                    <Button
                      onClick={handleSignOut}
                      variant="outline"
                      className="w-full justify-start border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 bg-transparent"
                    >
                      Sign Out
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Link href="/auth/signin" onClick={() => setIsMobileMenuOpen(false)}>
                      <Button className="w-full bg-artisan-accent-orange hover:bg-artisan-accent-yellow text-white">
                        Sign In
                      </Button>
                    </Link>
                    <Link href="/auth/signup" onClick={() => setIsMobileMenuOpen(false)}>
                      <Button
                        variant="outline"
                        className="w-full border-artisan-accent-orange text-artisan-accent-orange hover:bg-artisan-accent-orange hover:text-white bg-transparent"
                      >
                        Sign Up
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
