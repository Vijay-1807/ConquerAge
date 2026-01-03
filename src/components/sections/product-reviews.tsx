"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Star, X, Upload, Check } from "lucide-react";
import { useReviews } from "@/context/ReviewContext";
import { Product } from "@/lib/products";

interface ProductReviewsProps {
  product: Product;
}

export default function ProductReviews({ product }: ProductReviewsProps) {
  const { reviews, addReview, getReviewsByProductId, getAverageRating, getReviewCount } = useReviews();
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [userName, setUserName] = useState("");
  const [message, setMessage] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const productReviews = getReviewsByProductId(product.id);
  const averageRating = getAverageRating(product.id);
  const reviewCount = getReviewCount(product.id);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length + images.length > 5) {
      alert("You can upload a maximum of 5 images");
      return;
    }

    files.forEach((file) => {
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const imageUrl = event.target?.result as string;
          setImages((prev) => [...prev, imageUrl]);
          setImageFiles((prev) => [...prev, file]);
        };
        reader.readAsDataURL(file);
      }
    });
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (rating === 0) {
      alert("Please select a rating");
      return;
    }
    
    if (!userName.trim()) {
      alert("Please enter your name");
      return;
    }
    
    if (!message.trim()) {
      alert("Please write a review");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call delay
    setTimeout(() => {
      addReview({
        productId: product.id,
        userName: userName.trim(),
        rating,
        message: message.trim(),
        images,
        verified: true,
      });

      // Reset form
      setRating(0);
      setUserName("");
      setMessage("");
      setImages([]);
      setImageFiles([]);
      setShowReviewForm(false);
      setIsSubmitting(false);
    }, 500);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <>
      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    <section className="bg-white border-t border-gray-200 py-6 sm:py-8 md:py-10 px-4 sm:px-6 md:px-8 lg:px-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-black mb-3 sm:mb-4">Customer Reviews</h2>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 md:gap-4 mb-4 sm:mb-5">
            <div className="flex items-center gap-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={`sm:w-4 sm:h-4 ${
                      i < Math.floor(averageRating)
                        ? "fill-black text-black"
                        : i < averageRating
                        ? "fill-gray-400 text-gray-400"
                        : "fill-white text-gray-300 stroke-1.5"
                    }`}
                  />
                ))}
              </div>
              <span className="text-lg sm:text-xl font-bold text-black">
                {averageRating > 0 ? averageRating.toFixed(1) : "0.0"}
              </span>
            </div>
            <span className="text-xs sm:text-sm text-gray-600">
              ({reviewCount} {reviewCount === 1 ? "review" : "reviews"})
            </span>
          </div>
          
          {!showReviewForm && (
            <button
              onClick={() => setShowReviewForm(true)}
              className="px-4 sm:px-5 py-2 bg-black text-white text-xs font-semibold uppercase tracking-wider hover:bg-gray-800 active:scale-95 transition-all duration-200 touch-manipulation"
            >
              Write a Review
            </button>
          )}
        </div>

        {/* Review Form */}
        {showReviewForm && (
          <div className="mb-6 sm:mb-8 p-4 sm:p-5 md:p-6 border border-gray-200 rounded-lg bg-gray-50/50">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg sm:text-xl font-bold text-black">Write a Review</h3>
              <button
                onClick={() => {
                  setShowReviewForm(false);
                  setRating(0);
                  setUserName("");
                  setMessage("");
                  setImages([]);
                  setImageFiles([]);
                }}
                className="p-1.5 hover:bg-gray-200 rounded transition-colors active:scale-95 touch-manipulation"
                aria-label="Close review form"
              >
                <X size={18} className="text-gray-600" />
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              {/* Rating */}
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-black mb-2">
                  Rating <span className="text-red-600">*</span>
                </label>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setRating(i + 1)}
                      onMouseEnter={() => setHoveredRating(i + 1)}
                      onMouseLeave={() => setHoveredRating(0)}
                      className="focus:outline-none active:scale-95 transition-transform touch-manipulation"
                    >
                      <Star
                        size={20}
                        className={`sm:w-6 sm:h-6 ${
                          i < (hoveredRating || rating)
                            ? "fill-black text-black"
                            : "fill-white text-gray-400 stroke-1.5"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Name */}
              <div>
                <label htmlFor="userName" className="block text-xs sm:text-sm font-semibold text-black mb-1.5">
                  Your Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="userName"
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  required
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md bg-white text-black focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all"
                  placeholder="Enter your name"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs sm:text-sm font-semibold text-black mb-1.5">
                  Your Review <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={4}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md bg-white text-black focus:outline-none focus:ring-1 focus:ring-black focus:border-black resize-none transition-all"
                  placeholder="Share your experience with this product..."
                />
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-black mb-2">
                  Photos (Optional, max 5)
                </label>
                <div className="flex flex-wrap gap-2">
                  {images.map((image, index) => (
                    <div key={index} className="relative w-16 h-16 sm:w-20 sm:h-20 border border-gray-300 rounded-md overflow-hidden">
                      <Image
                        src={image}
                        alt={`Upload ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute -top-1 -right-1 w-5 h-5 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 active:scale-90 transition-all touch-manipulation"
                        aria-label="Remove image"
                      >
                        <X size={10} />
                      </button>
                    </div>
                  ))}
                  {images.length < 5 && (
                    <label className="w-16 h-16 sm:w-20 sm:h-20 border border-dashed border-gray-400 rounded-md flex items-center justify-center cursor-pointer hover:bg-gray-100 hover:border-gray-600 transition-all active:scale-95 touch-manipulation">
                      <Upload size={16} className="text-gray-600" />
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 sm:flex-none px-5 sm:px-6 py-2 bg-black text-white text-xs font-semibold uppercase tracking-wider hover:bg-gray-800 active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 touch-manipulation"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Check size={14} />
                      <span>Submit Review</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowReviewForm(false);
                    setRating(0);
                    setUserName("");
                    setMessage("");
                    setImages([]);
                    setImageFiles([]);
                  }}
                  className="flex-1 sm:flex-none px-5 sm:px-6 py-2 border border-gray-300 text-black text-xs font-semibold uppercase tracking-wider hover:bg-gray-100 hover:border-gray-400 active:scale-95 transition-all duration-200 touch-manipulation"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Reviews List */}
        <div className="space-y-3 sm:space-y-4">
          {productReviews.length === 0 ? (
            <div className="text-center py-6 sm:py-8 px-4 border border-dashed border-gray-300 rounded-lg bg-gray-50/50">
              <p className="text-sm text-gray-600">No reviews yet. Be the first to review this product!</p>
            </div>
          ) : (
            productReviews
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
              .map((review, index) => (
                <div 
                  key={review.id} 
                  className="border border-gray-200 rounded-lg p-3 sm:p-4 bg-white hover:shadow-sm transition-all duration-200"
                  style={{ 
                    animation: `fadeInUp 0.4s ease-out ${index * 0.03}s both`
                  }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2.5">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h4 className="font-semibold text-black text-sm sm:text-base">{review.userName}</h4>
                        {review.verified && (
                          <span className="px-1.5 py-0.5 bg-black text-white text-[10px] sm:text-xs font-semibold uppercase rounded whitespace-nowrap">
                            Verified Purchase
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={12}
                              className={`sm:w-3.5 sm:h-3.5 ${
                                i < review.rating
                                  ? "fill-black text-black"
                                  : "fill-white text-gray-300 stroke-1.5"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-gray-500">{formatDate(review.date)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-xs sm:text-sm text-gray-700 mb-2.5 leading-relaxed whitespace-pre-wrap">{review.message}</p>
                  
                  {review.images.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2.5">
                      {review.images.map((image, index) => (
                        <div 
                          key={index} 
                          className="relative w-16 h-16 sm:w-20 sm:h-20 border border-gray-200 rounded-md overflow-hidden cursor-pointer hover:border-gray-400 transition-colors group"
                        >
                          <Image
                            src={image}
                            alt={`Review image ${index + 1}`}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))
          )}
        </div>
      </div>
    </section>
    </>
  );
}

