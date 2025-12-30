"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product, products } from '@/lib/products';

interface RecommendationsProps {
  product: Product;
}

export default function Recommendations({ product }: RecommendationsProps) {
  // Get all products except the current one, limit to 4
  const recommendedProducts = products
    .filter(p => p.id !== product.id)
    .slice(0, 4);

  if (recommendedProducts.length === 0) {
    return null;
  }

  return (
    <section className="bg-white py-16 md:py-20 lg:py-24 px-5 md:px-8 lg:px-10">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12 lg:mb-16">
          <h2
            className="text-[28px] md:text-[36px] lg:text-[42px] font-semibold uppercase tracking-[0.02em] leading-[1.2] mb-3 md:mb-4"
            style={{
              fontFamily: 'var(--font-display), Inter, sans-serif',
              letterSpacing: '-0.02em',
            }}
          >
            You May Also Like
          </h2>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 lg:gap-7">
          {recommendedProducts.map((item) => (
            <Link
              key={item.id}
              href={`/products/${item.id}`}
              className="group flex flex-col h-full"
            >
              {/* Product Image */}
              <div className="relative aspect-[4/5] overflow-hidden mb-4 bg-gray-100 rounded-sm">
                <Image
                  src={item.images[0] || '/hero-images/img1.png'}
                  alt={item.name}
                  fill
                  className="object-cover transition-all duration-700 ease-out group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500 ease-out"></div>
              </div>

              {/* Product Info */}
              <div className="flex flex-col mb-6 min-h-[60px] flex-grow">
                <h3 className="text-[14px] font-semibold uppercase tracking-[0.05em] leading-[1.4] mb-2 text-black group-hover:text-black/80 transition-colors duration-300">
                  {item.name}
                </h3>
                <p className="text-[14px] text-[#666666] leading-[1.6] font-medium">
                  {item.price}
                </p>
              </div>

              {/* Shop Now Button */}
              <div className="w-full py-3 px-8 rounded-full bg-black text-white text-[12px] font-semibold uppercase tracking-[0.1em] text-center transition-all duration-300 ease-out hover:bg-[#333333] hover:scale-[1.02] active:scale-[0.98]">
                Shop now
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

