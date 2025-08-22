"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail } from "lucide-react"
import { useState } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [status, setStatus] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("sending")
    // In a real application, you would send this data to a serverless function or API route
    // For now, we'll simulate a successful submission
    console.log("Contact form submitted:", formData)
    await new Promise((resolve) => setTimeout(resolve, 1500)) // Simulate network delay
    setStatus("success")
    setFormData({ name: "", email: "", subject: "", message: "" })
    setTimeout(() => setStatus(null), 5000) // Clear status after 5 seconds
  }

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-artisan-text-primary">Contact Us</h1>
      <p className="text-center text-lg text-muted-foreground mb-10">
        Have a question or need assistance? Reach out to us!
      </p>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="bg-artisan-card-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold mb-6 text-artisan-accent-orange">Send us a message</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="name" className="text-artisan-text-primary">
                Your Name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <Label htmlFor="email" className="text-artisan-text-primary">
                Your Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="john.doe@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <Label htmlFor="subject" className="text-artisan-text-primary">
                Subject
              </Label>
              <Input
                id="subject"
                type="text"
                placeholder="Inquiry about an order"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <Label htmlFor="message" className="text-artisan-text-primary">
                Message
              </Label>
              <Textarea
                id="message"
                placeholder="Type your message here..."
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-artisan-accent-orange hover:bg-artisan-accent-yellow text-white transition-colors"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </Button>
            {status === "success" && (
              <p className="text-green-600 text-center mt-4">Your message has been sent successfully!</p>
            )}
            {status === "error" && (
              <p className="text-red-600 text-center mt-4">Failed to send message. Please try again.</p>
            )}
          </form>
        </div>

        {/* Contact Information & Map */}
        <div className="space-y-8">
          <div className="bg-artisan-card-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-6 text-artisan-accent-orange">Our Details</h2>
            <div className="space-y-4 text-muted-foreground">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-artisan-accent-orange" />
                <span>123 Artisan Lane, Craft City, India - 12345</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-artisan-accent-orange" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-artisan-accent-orange" />
                <span>info@artisanaxis.com</span>
              </div>
            </div>
          </div>

          <div className="bg-artisan-card-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-6 text-artisan-accent-orange">Find Us on Map</h2>
            <div className="relative w-full h-64 rounded-lg overflow-hidden">
              {/* Google Maps Embed Placeholder */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.0000000000005!2d77.20000000000000!3d28.613939999999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b328a0f13%3A0x462f1774e2110d1a!2sIndia%20Gate!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Artisan Axis Location"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
