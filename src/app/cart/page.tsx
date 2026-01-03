"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X, ShoppingBag, Truck, Tag, Check, XCircle } from "lucide-react";
import AnnouncementBar from "@/components/sections/announcement-bar";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, getTotalPrice, getTotalItems } = useCart();
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState("");

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const validCoupons: { [key: string]: { discount: number; description: string } } = {
    GIVEME10: { discount: 10, description: "Avail 10% Off on your first purchase." },
  };

  const handleApplyCoupon = () => {
    const code = couponCode.toUpperCase().trim();
    if (validCoupons[code]) {
      setAppliedCoupon(code);
      setCouponError("");
      setCouponCode("");
    } else {
      setCouponError("Invalid coupon code");
      setAppliedCoupon(null);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode("");
    setCouponError("");
  };

  const getDiscountAmount = () => {
    if (!appliedCoupon || !validCoupons[appliedCoupon]) return 0;
    const subtotal = getTotalPrice();
    const discountPercent = validCoupons[appliedCoupon].discount;
    return (subtotal * discountPercent) / 100;
  };

  const getFinalTotal = () => {
    return getTotalPrice() - getDiscountAmount();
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
            <h1 className="text-2xl sm:text-3xl font-bold text-black mb-2">Shopping Cart</h1>
            <p className="text-sm sm:text-base text-gray-600">
              {items.length === 0
                ? "Your cart is empty"
                : `${getTotalItems()} ${getTotalItems() === 1 ? "item" : "items"} in your cart`}
            </p>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-12 sm:py-16 md:py-20 px-4">
              <div className="max-w-md mx-auto">
                <ShoppingBag size={56} className="sm:w-16 sm:h-16 mx-auto text-gray-300 mb-4 sm:mb-6" />
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-700 mb-2 sm:mb-3">Your cart is empty</h2>
                <p className="text-sm sm:text-base text-gray-500 mb-6 sm:mb-8">Start adding items to your cart</p>
                <Link
                  href="/"
                  className="inline-block px-6 sm:px-8 py-2.5 sm:py-3 bg-black text-white rounded-lg text-sm sm:text-base font-medium hover:bg-gray-800 transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-3 sm:space-y-4">
                {items.map((item, index) => {
                  const colorVariant = item.product.colors.find((c) => c.id === item.color);
                  const productImage = colorVariant?.image || item.product.images[0] || "/placeholder.jpg";
                  // Calculate original price (assuming 20% discount for display purposes)
                  const originalPrice = Math.round(item.product.rawPrice * 1.2);
                  const discountedPrice = item.product.rawPrice;
                  const itemSubtotal = discountedPrice * item.quantity;

                  return (
                    <div
                      key={item.id}
                      className="bg-white border border-gray-200 rounded-lg p-3 sm:p-4 lg:p-6 hover:shadow-md transition-all duration-300 sm:flex sm:flex-row sm:gap-3 sm:gap-4"
                      style={{ 
                        animation: `fadeInUp 0.5s ease-out ${index * 0.05}s both`
                      }}
                    >
                      {/* Mobile View - Matches Image Design */}
                      <div className="sm:hidden bg-gray-50 rounded-lg p-4">
                        <div className="flex gap-4">
                          {/* Product Image */}
                          <Link 
                            href={`/products/${item.product.id}`} 
                            className="flex-shrink-0 w-20 h-20 bg-gray-100 rounded-lg overflow-hidden"
                          >
                            <div className="relative w-full h-full">
                              <Image
                                src={productImage}
                                alt={item.product.name}
                                fill
                                className="object-cover"
                                sizes="80px"
                              />
                            </div>
                          </Link>

                          {/* Product Details */}
                          <div className="flex-1 min-w-0">
                            {/* Product Name */}
                            <Link href={`/products/${item.product.id}`}>
                              <h3 className="text-sm font-semibold text-black mb-1 line-clamp-2 hover:text-gray-600 transition-colors">
                                {item.product.name} - {item.size}
                              </h3>
                            </Link>
                            
                            {/* Remove Link */}
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-sm text-black hover:text-gray-600 underline mb-3"
                            >
                              REMOVE
                            </button>

                            {/* Price Section */}
                            <div className="mb-3">
                              <p className="text-sm text-red-600 line-through mb-1">
                                {formatPrice(originalPrice)}
                              </p>
                              <p className="text-base font-bold text-black">
                                {formatPrice(discountedPrice)}
                              </p>
                            </div>

                            {/* Quantity Section */}
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-sm text-black">Quantity:</span>
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="w-8 h-8 flex items-center justify-center bg-gray-300 rounded hover:bg-gray-400 active:scale-95 transition-all duration-200 touch-manipulation"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus size={14} />
                                </button>
                                <input
                                  type="number"
                                  value={item.quantity}
                                  onChange={(e) => {
                                    const newQuantity = parseInt(e.target.value) || 1;
                                    updateQuantity(item.id, newQuantity);
                                  }}
                                  className="w-10 h-8 text-center text-sm font-semibold border-0 bg-white rounded"
                                  min="1"
                                />
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="w-8 h-8 flex items-center justify-center bg-gray-300 rounded hover:bg-gray-400 active:scale-95 transition-all duration-200 touch-manipulation"
                                  aria-label="Increase quantity"
                                >
                                  <Plus size={14} />
                                </button>
                              </div>
                            </div>

                            {/* Subtotal Section */}
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-black">Subtotal:</span>
                              <span className="text-base font-bold text-black">
                                {formatPrice(itemSubtotal)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Desktop/Tablet View - Original Design */}
                      <div className="hidden sm:flex flex-1 gap-3 sm:gap-4">
                        {/* Product Image */}
                        <Link 
                          href={`/products/${item.product.id}`} 
                          className="flex-shrink-0 w-24 md:w-32 h-28 md:h-32 bg-gray-100 rounded-lg overflow-hidden group/image"
                        >
                          <div className="relative w-full h-full">
                            <Image
                              src={productImage}
                              alt={item.product.name}
                              fill
                              className="object-cover group-hover/image:scale-105 transition-transform duration-300"
                              sizes="(max-width: 1024px) 150px, 128px"
                            />
                          </div>
                        </Link>

                        {/* Product Details */}
                        <div className="flex-1 flex flex-col sm:flex-row gap-3 sm:gap-4 min-w-0">
                          <div className="flex-1 min-w-0 flex flex-col justify-between">
                            <div>
                              <Link href={`/products/${item.product.id}`}>
                                <h3 className="text-sm sm:text-base md:text-lg font-semibold text-black mb-1.5 sm:mb-2 hover:text-gray-600 transition-colors line-clamp-2">
                                  {item.product.name}
                                </h3>
                              </Link>
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3">
                                <span className="capitalize">Color: <span className="font-medium">{item.color}</span></span>
                                <span>Size: <span className="font-medium">{item.size}</span></span>
                              </div>
                              <p className="text-base sm:text-lg md:text-xl font-bold text-black mb-3 sm:mb-4">
                                {formatPrice(item.product.rawPrice * item.quantity)}
                              </p>
                            </div>

                            {/* Quantity Controls */}
                            <div className="flex items-center gap-2 sm:gap-3">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center border-2 border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 active:scale-95 transition-all duration-200 touch-manipulation"
                                aria-label="Decrease quantity"
                              >
                                <Minus size={16} className="sm:w-4 sm:h-4" />
                              </button>
                              <span className="w-12 sm:w-14 text-center font-semibold text-sm sm:text-base border-2 border-transparent">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center border-2 border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 active:scale-95 transition-all duration-200 touch-manipulation"
                                aria-label="Increase quantity"
                              >
                                <Plus size={16} className="sm:w-4 sm:h-4" />
                              </button>
                            </div>
                          </div>

                          {/* Remove Button */}
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="self-start sm:self-center w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 active:scale-95 touch-manipulation"
                            aria-label="Remove item"
                          >
                            <X size={18} className="sm:w-5 sm:h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-5 md:p-6 lg:sticky lg:top-24 xl:top-32 shadow-sm lg:shadow-none">
                  <h2 className="text-lg sm:text-xl font-bold text-black mb-4 sm:mb-6">Order Summary</h2>

                  {/* Coupon Code Section */}
                  <div className="mb-4 sm:mb-6 pb-4 sm:pb-6 border-b border-gray-200">
                    {appliedCoupon ? (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3 sm:p-4">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2 flex-1">
                            <Check size={18} className="text-green-600 flex-shrink-0 mt-0.5" />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-green-800">Coupon Applied</p>
                              <p className="text-xs text-green-700 mt-1">{validCoupons[appliedCoupon].description}</p>
                              <p className="text-xs font-mono font-bold text-green-800 mt-1">Code: {appliedCoupon}</p>
                            </div>
                          </div>
                          <button
                            onClick={handleRemoveCoupon}
                            className="text-green-600 hover:text-green-800 transition-colors"
                            aria-label="Remove coupon"
                          >
                            <XCircle size={18} />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Tag size={16} className="text-gray-600" />
                          <p className="text-sm font-semibold text-black">Apply Coupon</p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <input
                            type="text"
                            value={couponCode}
                            onChange={(e) => {
                              setCouponCode(e.target.value);
                              setCouponError("");
                            }}
                            placeholder="Enter code"
                            className="flex-1 px-3 py-2.5 sm:py-2 text-sm border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                            onKeyPress={(e) => e.key === "Enter" && handleApplyCoupon()}
                          />
                          <button
                            onClick={handleApplyCoupon}
                            className="px-4 sm:px-5 py-2.5 sm:py-2 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 active:scale-95 transition-all duration-200 whitespace-nowrap touch-manipulation"
                          >
                            Apply
                          </button>
                        </div>
                        {couponError && (
                          <p className="text-xs text-red-600 mt-2">{couponError}</p>
                        )}
                        <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                          <p className="text-xs font-semibold text-black mb-1">Get 10% Off</p>
                          <p className="text-xs text-gray-600 mb-1">Avail 10% Off on your first purchase.</p>
                          <p className="text-xs font-mono font-bold text-black">Code - GIVEME10</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
                    <div className="flex justify-between text-sm sm:text-base text-gray-600">
                      <span>Subtotal ({getTotalItems()} items)</span>
                      <span>{formatPrice(getTotalPrice())}</span>
                    </div>
                    {appliedCoupon && (
                      <div className="flex justify-between text-sm sm:text-base text-green-600">
                        <span>Discount ({validCoupons[appliedCoupon].discount}%)</span>
                        <span>-{formatPrice(getDiscountAmount())}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm sm:text-base text-gray-600">
                      <span>Shipping</span>
                      <span className="text-green-600">Free</span>
                    </div>
                    <div className="border-t border-gray-200 pt-3 sm:pt-4 flex justify-between text-base sm:text-lg font-bold text-black">
                      <span>Total</span>
                      <span>{formatPrice(getFinalTotal())}</span>
                    </div>
                  </div>

                  <div className="space-y-2.5 sm:space-y-3">
                    <Link
                      href="/checkout"
                      className="block w-full py-3 sm:py-3.5 px-4 sm:px-6 bg-black text-white text-center rounded-lg text-sm sm:text-base font-semibold hover:bg-gray-800 active:scale-98 transition-all duration-200 touch-manipulation"
                    >
                      Proceed to Checkout
                    </Link>
                    <Link
                      href="/"
                      className="block w-full py-3 sm:py-3.5 px-4 sm:px-6 border-2 border-gray-300 text-black text-center rounded-lg text-sm sm:text-base font-medium hover:bg-gray-50 hover:border-gray-400 active:scale-98 transition-all duration-200 touch-manipulation"
                    >
                      Continue Shopping
                    </Link>
                  </div>

                  <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-200">
                    <div className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600">
                      <Truck size={16} className="sm:w-[18px] sm:h-[18px] text-black flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-black mb-1">Free Shipping</p>
                        <p className="text-xs sm:text-sm">Free shipping on all orders. Cash on delivery available.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
    </>
  );
}

