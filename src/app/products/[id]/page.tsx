"use client";

import React, { use } from 'react';
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import ProductHero from "@/components/sections/product-hero";
import Recommendations from "@/components/sections/recommendations";
import { getProductById } from "@/lib/products";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const product = getProductById(resolvedParams.id);

  // If product not found, show 404 or redirect
  if (!product) {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold mb-4">Product Not Found</h1>
          <p className="text-gray-600">The product you're looking for doesn't exist.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Product Hero Section - Keep all existing features */}
      <ProductHero product={product} />

      {/* Recommendations Section */}
      <Recommendations product={product} />

      <Footer />
    </main>
  );
}
