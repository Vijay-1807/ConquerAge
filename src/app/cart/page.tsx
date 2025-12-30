"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X, ShoppingBag, Truck } from "lucide-react";
import AnnouncementBar from "@/components/sections/announcement-bar";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, getTotalPrice, getTotalItems } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <main className="min-h-screen bg-white">
      <AnnouncementBar />
      <Header />
      
      <div className="pt-32 pb-20 px-5 lg:px-10">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-black mb-2">Shopping Cart</h1>
            <p className="text-gray-600">
              {items.length === 0
                ? "Your cart is empty"
                : `${getTotalItems()} ${getTotalItems() === 1 ? "item" : "items"} in your cart`}
            </p>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-20">
              <ShoppingBag size={64} className="mx-auto text-gray-300 mb-4" />
              <h2 className="text-2xl font-semibold text-gray-700 mb-2">Your cart is empty</h2>
              <p className="text-gray-500 mb-6">Start adding items to your cart</p>
              <Link
                href="/"
                className="inline-block px-6 py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => {
                  const colorVariant = item.product.colors.find((c) => c.id === item.color);
                  const productImage = colorVariant?.image || item.product.images[0] || "/placeholder.jpg";

                  return (
                    <div
                      key={item.id}
                      className="bg-white border border-gray-200 rounded-lg p-4 lg:p-6 flex flex-col sm:flex-row gap-4"
                    >
                      {/* Product Image */}
                      <Link href={`/products/${item.product.id}`} className="flex-shrink-0">
                        <div className="relative w-full sm:w-32 h-32 bg-gray-100 rounded-lg overflow-hidden">
                          <Image
                            src={productImage}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                      </Link>

                      {/* Product Details */}
                      <div className="flex-1 flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                          <Link href={`/products/${item.product.id}`}>
                            <h3 className="text-lg font-semibold text-black mb-1 hover:text-gray-600 transition-colors">
                              {item.product.name}
                            </h3>
                          </Link>
                          <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                            <span>Color: {item.color}</span>
                            <span>Size: {item.size}</span>
                          </div>
                          <p className="text-lg font-bold text-black mb-4">
                            {formatPrice(item.product.rawPrice * item.quantity)}
                          </p>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="w-12 text-center font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="self-start sm:self-center w-8 h-8 flex items-center justify-center text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          aria-label="Remove item"
                        >
                          <X size={20} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-32">
                  <h2 className="text-xl font-bold text-black mb-6">Order Summary</h2>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal ({getTotalItems()} items)</span>
                      <span>{formatPrice(getTotalPrice())}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Shipping</span>
                      <span className="text-green-600">Free</span>
                    </div>
                    <div className="border-t border-gray-200 pt-4 flex justify-between text-lg font-bold text-black">
                      <span>Total</span>
                      <span>{formatPrice(getTotalPrice())}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Link
                      href="/checkout"
                      className="block w-full py-3 px-6 bg-black text-white text-center rounded-lg font-medium hover:bg-gray-800 transition-colors"
                    >
                      Proceed to Checkout
                    </Link>
                    <Link
                      href="/"
                      className="block w-full py-3 px-6 border border-gray-300 text-black text-center rounded-lg font-medium hover:bg-gray-50 transition-colors"
                    >
                      Continue Shopping
                    </Link>
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="flex items-start gap-3 text-sm text-gray-600">
                      <Truck size={18} className="text-black flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-black mb-1">Free Shipping</p>
                        <p>Free shipping on all orders. Cash on delivery available.</p>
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
  );
}

