"use client";

import React, { use } from 'react';
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import ProductHero from "@/components/sections/product-hero";
import Recommendations from "@/components/sections/recommendations";
import ProductReviews from "@/components/sections/product-reviews";
import { getProductById } from "@/lib/products";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const product = getProductById(resolvedParams.id);

  // If product not found, show 404 - only product-1 through product-8 are valid
  if (!product) {
    return (
      <main className="min-h-screen bg-white">
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
            <p className="text-gray-600 mb-6">The product you're looking for doesn't exist.</p>
            <a
              href="/"
              className="inline-block px-6 py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
            >
              Continue Shopping
            </a>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Product Hero Section - Keep all existing features */}
      <ProductHero product={product} />

      {/* Reviews Section */}
      <ProductReviews product={product} />

      {/* Recommendations Section */}
      <Recommendations product={product} />

      <Footer />
    </main>
  );
}
