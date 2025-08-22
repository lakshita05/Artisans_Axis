import Link from "next/link"
import { Mountain, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react"

export default function SiteFooter() {
  return (
    <footer className="bg-artisan-text-primary text-artisan-card-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Brand Section */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-artisan-accent-orange">
              <Mountain className="h-5 w-5 sm:h-6 sm:w-6" />
              <span className="text-lg sm:text-xl">Artisan Axis</span>
            </Link>
            <p className="text-sm text-gray-300 leading-relaxed pr-0 sm:pr-4">
              Connecting you with authentic Indian handcrafted treasures. Supporting artisans, preserving traditions,
              and bringing unique craftsmanship to your home.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="text-gray-300 hover:text-artisan-accent-orange transition-colors">
                <Facebook className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="text-gray-300 hover:text-artisan-accent-orange transition-colors">
                <Instagram className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link href="#" className="text-gray-300 hover:text-artisan-accent-orange transition-colors">
                <Twitter className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="sr-only">Twitter</span>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-base sm:text-lg font-semibold text-artisan-accent-yellow">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-gray-300 hover:text-artisan-accent-orange transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-gray-300 hover:text-artisan-accent-orange transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-gray-300 hover:text-artisan-accent-orange transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-artisan-accent-orange transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-300 hover:text-artisan-accent-orange transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-artisan-accent-orange transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h3 className="text-base sm:text-lg font-semibold text-artisan-accent-yellow">Customer Service</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/profile" className="text-gray-300 hover:text-artisan-accent-orange transition-colors">
                  My Account
                </Link>
              </li>
              <li>
                <Link
                  href="/profile#orders"
                  className="text-gray-300 hover:text-artisan-accent-orange transition-colors"
                >
                  Order History
                </Link>
              </li>
              <li>
                <Link
                  href="/profile#wishlist"
                  className="text-gray-300 hover:text-artisan-accent-orange transition-colors"
                >
                  Wishlist
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-artisan-accent-orange transition-colors">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-artisan-accent-orange transition-colors">
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-artisan-accent-orange transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-base sm:text-lg font-semibold text-artisan-accent-yellow">Contact Info</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-artisan-accent-orange mt-0.5 flex-shrink-0" />
                <span className="text-gray-300">
                  123 Artisan Lane
                  <br />
                  Craft City, India - 12345
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-artisan-accent-orange flex-shrink-0" />
                <span className="text-gray-300">+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-artisan-accent-orange flex-shrink-0" />
                <span className="text-gray-300">info@artisanaxis.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-8 sm:mt-12 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-300 text-center sm:text-left">
            &copy; {new Date().getFullYear()} Artisan Axis. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center sm:justify-end gap-4 sm:gap-6 text-sm">
            <Link href="#" className="text-gray-300 hover:text-artisan-accent-orange transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-gray-300 hover:text-artisan-accent-orange transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="text-gray-300 hover:text-artisan-accent-orange transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
