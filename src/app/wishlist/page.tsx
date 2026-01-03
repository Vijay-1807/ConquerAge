"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, X } from "lucide-react";
import AnnouncementBar from "@/components/sections/announcement-bar";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

export default function WishlistPage() {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = (product: Product) => {
    const defaultColor = product.colors[0]?.id || "default";
    const defaultSize = product.sizes[0] || "Medium";
    addToCart(product, defaultColor, defaultSize, 1);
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
    <main className="min-h-screen bg-white">
      <AnnouncementBar />
      <Header />
      
      <div className="pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-5 lg:px-10">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-black mb-2">My Wishlist</h1>
            <p className="text-sm sm:text-base text-gray-600">
              {items.length === 0
                ? "Your wishlist is empty"
                : `${items.length} ${items.length === 1 ? "item" : "items"} saved`}
            </p>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-12 sm:py-16 md:py-20 px-4">
              <Heart size={48} className="sm:w-16 sm:h-16 mx-auto text-gray-300 mb-4" />
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-700 mb-2">No items in your wishlist</h2>
              <p className="text-sm sm:text-base text-gray-500 mb-6">Start adding items you love to your wishlist</p>
              <Link
                href="/"
                className="inline-block px-5 sm:px-6 py-2.5 sm:py-3 bg-black text-white rounded-lg text-sm sm:text-base font-medium hover:bg-gray-800 transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
              {items.map((product, index) => (
                <div
                  key={product.id}
                  className="group relative bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300"
                  style={{ 
                    animation: `fadeInUp 0.5s ease-out ${index * 0.05}s both`
                  }}
                >
                  {/* Remove from Wishlist Button */}
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-10 w-8 h-8 sm:w-9 sm:h-9 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-red-50 hover:text-red-600 active:scale-90 transition-all duration-200 touch-manipulation"
                    aria-label="Remove from wishlist"
                  >
                    <X size={16} className="sm:w-4 sm:h-4" />
                  </button>

                  {/* Product Image */}
                  <Link href={`/products/${product.id}`} className="block">
                    <div className="relative w-full aspect-square bg-gray-100 overflow-hidden">
                      <Image
                        src={product.images[0] || product.colors[0]?.image || "/placeholder.jpg"}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300"></div>
                    </div>
                  </Link>

                  {/* Product Info */}
                  <div className="p-3 sm:p-4">
                    <Link href={`/products/${product.id}`}>
                      <h3 className="text-xs sm:text-sm font-semibold text-black mb-2 sm:mb-2.5 line-clamp-2 hover:text-gray-600 transition-colors leading-snug">
                        {product.name}
                      </h3>
                    </Link>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                      <span className="text-base sm:text-lg md:text-xl font-bold text-black">{product.price}</span>
                      {product.reviews && (
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <span className="text-yellow-500">★</span>
                          <span className="font-medium">{product.reviews.rating}</span>
                          <span className="text-gray-400">({product.reviews.count})</span>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="flex-1 py-2.5 sm:py-3 px-3 sm:px-4 bg-black text-white text-xs sm:text-sm font-semibold rounded-lg hover:bg-gray-800 active:scale-95 transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 touch-manipulation"
                      >
                        <ShoppingBag size={14} className="sm:w-4 sm:h-4" />
                        <span className="hidden sm:inline">Add to Cart</span>
                        <span className="sm:hidden">Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
    </>
  );
}

