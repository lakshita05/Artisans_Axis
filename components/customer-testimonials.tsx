"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { sanitizeImageSrc } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    location: "New York, USA",
    rating: 5,
    comment:
      "Absolutely stunning craftsmanship! The ceramic vase I ordered exceeded my expectations. You can feel the love and tradition in every piece. Artisan Axis has become my go-to for unique home decor.",
    image: "/placeholder.svg?height=80&width=80",
    product: "Hand-Painted Ceramic Vase",
  },
  {
    id: 2,
    name: "Michael Chen",
    location: "Toronto, Canada",
    rating: 5,
    comment:
      "The quality is exceptional and the story behind each piece makes it even more special. I've purchased several items as gifts and everyone has been amazed by the authenticity and beauty.",
    image: "/placeholder.svg?height=80&width=80",
    product: "Wooden Elephant Carving",
  },
  {
    id: 3,
    name: "Emma Thompson",
    location: "London, UK",
    rating: 5,
    comment:
      "I love supporting artisans through Artisan Axis. The silk scarf I bought is not just beautiful, but knowing it supports traditional craftspeople makes it even more meaningful to me.",
    image: "/placeholder.svg?height=80&width=80",
    product: "Embroidered Silk Scarf",
  },
  {
    id: 4,
    name: "David Rodriguez",
    location: "Madrid, Spain",
    rating: 5,
    comment:
      "Fast shipping, excellent packaging, and the most beautiful handcrafted items. The attention to detail in every piece is remarkable. Highly recommend to anyone who appreciates authentic craftsmanship.",
    image: "/placeholder.svg?height=80&width=80",
    product: "Brass Diya Set",
  },
]

export default function CustomerTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
    }, 5000) // Change testimonial every 5 seconds

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const goToPrevious = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  const goToNext = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false)
    setCurrentIndex(index)
  }

  const currentTestimonial = testimonials[currentIndex]

  return (
    <div className="relative max-w-4xl mx-auto">
      <Card className="bg-artisan-card-white shadow-xl border-0">
        <CardContent className="p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
              <Image
                src={sanitizeImageSrc(currentTestimonial.image, "/placeholder.svg")}
                alt={currentTestimonial.name}
                width={80}
                height={80}
                className="rounded-full object-cover border-4 border-artisan-accent-yellow"
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="flex justify-center md:justify-start items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < currentTestimonial.rating
                        ? "fill-artisan-accent-yellow text-artisan-accent-yellow"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <blockquote className="text-lg md:text-xl text-artisan-text-primary italic leading-relaxed mb-6">
                "{currentTestimonial.comment}"
              </blockquote>
              <div className="space-y-1">
                <p className="font-semibold text-artisan-text-primary text-lg">{currentTestimonial.name}</p>
                <p className="text-muted-foreground">{currentTestimonial.location}</p>
                <p className="text-sm text-artisan-accent-orange font-medium">
                  Purchased: {currentTestimonial.product}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Navigation Arrows */}
      <Button
        variant="outline"
        size="icon"
        className="absolute left-4 top-1/2 transform -translate-y-1/2 rounded-full bg-artisan-card-white border-2 border-artisan-accent-orange text-artisan-accent-orange hover:bg-artisan-accent-orange hover:text-white transition-all duration-300"
        onClick={goToPrevious}
      >
        <ChevronLeft className="h-5 w-5" />
        <span className="sr-only">Previous testimonial</span>
      </Button>
      <Button
        variant="outline"
        size="icon"
        className="absolute right-4 top-1/2 transform -translate-y-1/2 rounded-full bg-artisan-card-white border-2 border-artisan-accent-orange text-artisan-accent-orange hover:bg-artisan-accent-orange hover:text-white transition-all duration-300"
        onClick={goToNext}
      >
        <ChevronRight className="h-5 w-5" />
        <span className="sr-only">Next testimonial</span>
      </Button>

      {/* Dots Indicator */}
      <div className="flex justify-center mt-8 gap-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "bg-artisan-accent-orange scale-125"
                : "bg-gray-300 hover:bg-artisan-accent-orange/50"
            }`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to testimonial ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
