"use client"

import { useState } from "react"
import { Star, ThumbsUp, Verified } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { ProductReview } from "@/lib/db"
import WriteReviewForm from "./write-review-form"
import { useRouter } from "next/navigation"

interface ProductReviewsProps {
  productId: string
  reviews: ProductReview[]
}

export default function ProductReviews({ productId, reviews }: ProductReviewsProps) {
  const [showWriteReview, setShowWriteReview] = useState(false)
  const [sortBy, setSortBy] = useState("newest")
  const router = useRouter()

  // Calculate rating statistics
  const totalReviews = reviews.length
  const averageRating = totalReviews > 0 ? reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews : 0

  const ratingCounts = [5, 4, 3, 2, 1].map((rating) => reviews.filter((review) => review.rating === rating).length)

  // Sort reviews
  const sortedReviews = [...reviews].sort((a, b) => {
    switch (sortBy) {
      case "oldest":
        return new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
      case "highest":
        return b.rating - a.rating
      case "lowest":
        return a.rating - b.rating
      case "newest":
      default:
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    }
  })

  const handleReviewSuccess = () => {
    setShowWriteReview(false)
    router.refresh()
  }

  const renderStars = (rating: number, size = "w-4 h-4") => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${size} ${star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Reviews Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold text-gray-900">Customer Reviews</h3>
          {totalReviews > 0 && (
            <div className="flex items-center gap-2 mt-2">
              {renderStars(Math.round(averageRating))}
              <span className="text-lg font-semibold">{averageRating.toFixed(1)}</span>
              <span className="text-gray-600">
                ({totalReviews} review{totalReviews !== 1 ? "s" : ""})
              </span>
            </div>
          )}
        </div>

        {!showWriteReview && (
          <Button onClick={() => setShowWriteReview(true)} className="bg-orange-500 hover:bg-orange-600 text-white">
            Write Review
          </Button>
        )}
      </div>

      {/* Write Review Form */}
      {showWriteReview && (
        <WriteReviewForm
          productId={productId}
          onSuccess={handleReviewSuccess}
          onCancel={() => setShowWriteReview(false)}
        />
      )}

      {/* Rating Distribution */}
      {totalReviews > 0 && (
        <Card>
          <CardContent className="p-6">
            <h4 className="font-semibold mb-4">Rating Distribution</h4>
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map((rating, index) => (
                <div key={rating} className="flex items-center gap-3">
                  <span className="text-sm font-medium w-8">{rating}</span>
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                      style={{
                        width: totalReviews > 0 ? `${(ratingCounts[index] / totalReviews) * 100}%` : "0%",
                      }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 w-8">{ratingCounts[index]}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Reviews List */}
      {totalReviews > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold">All Reviews ({totalReviews})</h4>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="oldest">Oldest First</SelectItem>
                <SelectItem value="highest">Highest Rating</SelectItem>
                <SelectItem value="lowest">Lowest Rating</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-4">
            {sortedReviews.map((review) => (
              <Card key={review.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                        <span className="text-orange-600 font-semibold">
                          {review.user_profiles?.full_name?.charAt(0) || "U"}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{review.user_profiles?.full_name || "Anonymous User"}</span>
                          {review.verified_purchase && (
                            <div className="flex items-center gap-1 text-green-600 text-xs">
                              <Verified className="w-3 h-3" />
                              <span>Verified Purchase</span>
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          {renderStars(review.rating)}
                          <span className="text-sm text-gray-500">
                            {new Date(review.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {review.title && <h5 className="font-semibold text-gray-900 mb-2">{review.title}</h5>}

                  <p className="text-gray-700 mb-4 leading-relaxed">{review.comment}</p>

                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <button className="flex items-center gap-1 hover:text-gray-700 transition-colors">
                      <ThumbsUp className="w-4 h-4" />
                      <span>Helpful ({review.helpful_count})</span>
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* No Reviews State */}
      {totalReviews === 0 && !showWriteReview && (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-8 h-8 text-gray-400" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">No Reviews Yet</h4>
            <p className="text-gray-600 mb-6">Be the first to share your thoughts about this product!</p>
            <Button onClick={() => setShowWriteReview(true)} className="bg-orange-500 hover:bg-orange-600 text-white">
              Write First Review
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
