"use client";

import React from 'react';
import Image from 'next/image';


/**
 * WinterEssentialsCarousel Component
 * 
 * Clones the "WINTER ESSENTIALS" product carousel section.
 * Features:
 * - Left-aligned section heading with slider controls on the right.
 * - Product grid with name, price, and "Shop now" buttons.
 * - Pixel-perfect alignment and typography based on computed styles and design system.
 */

interface Product {
  id: string;
  name: string;
  price: string;
  imageUrl: string;
}

const products: Product[] = [
  {
    id: 'product-1',
    name: 'Lightweight Lounge Pants — Black',
    price: '₹ 1,490.00',
    imageUrl: '/hero-images/img1.png',
  },
  {
    id: 'product-2',
    name: 'Lightweight Lounge Pants — Dark Brown',
    price: '₹ 1,490.00',
    imageUrl: '/hero-images/img2.png',
  },
  {
    id: 'product-3',
    name: 'Classic Relaxed Chinos — Muted Green',
    price: '₹ 2,100.00',
    imageUrl: '/hero-images/img3.png',
  },
  {
    id: 'product-4',
    name: 'Classic Relaxed Chinos — Black',
    price: '₹ 2,100.00',
    imageUrl: '/hero-images/img4.png',
  },
  {
    id: 'product-5',
    name: 'Lightweight Lounge Pants — Navy Blue',
    price: '₹ 1,490.00',
    imageUrl: '/hero-images/img5.png',
  },
  {
    id: 'product-6',
    name: 'Classic Relaxed Chinos — Navy Blue',
    price: '₹ 2,100.00',
    imageUrl: '/hero-images/img6.png',
  },
  {
    id: 'product-7',
    name: 'Classic Relaxed Chinos — Navy Blue',
    price: '₹ 2,100.00',
    imageUrl: '/hero-images/img7.png',
  },
  {
    id: 'product-8',
    name: 'Classic Relaxed Chinos — Navy Blue',
    price: '₹ 2,100.00',
    imageUrl: '/hero-images/img8.png',
  },
];

export default function WinterEssentialsCarousel() {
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
    <section className="bg-white py-[80px]">
      <div className="container px-[20px] max-w-[1440px] mx-auto">
        {/* Header Section */}
          <div className="text-center mb-[40px]">
            <h2 
              className="text-[28px] md:text-[36px] lg:text-[42px] font-semibold uppercase tracking-[0.02em] leading-[1.2] mb-3 md:mb-4"
              style={{
                fontFamily: 'var(--font-display), Inter, sans-serif',
                letterSpacing: '-0.02em',
              }}
            >
              New Drop Release
          </h2>
            <p className="text-[#666666] text-[14px] md:text-[16px] leading-[1.6] max-w-[600px] mx-auto">
              Discover our latest collection of essential pieces
            </p>
        </div>

        {/* Product Carousel Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 lg:gap-7">
            {products.map((product, index) => (
              <div 
                key={product.id} 
                className="group flex flex-col h-full opacity-0"
                style={{
                  animation: `fadeInUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.05}s forwards`,
                }}
              >
              {/* Product Image */}
              <div className="relative aspect-[4/5] overflow-hidden mb-4 bg-gray-100 rounded-sm">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  className="object-cover transition-all duration-700 ease-out group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500 ease-out"></div>
              </div>

              {/* Product Info - Fixed height to ensure consistency */}
              <div className="flex flex-col mb-6 min-h-[60px] flex-grow">
                <h3 className="text-[14px] font-semibold uppercase tracking-[0.05em] leading-[1.4] mb-2 text-black group-hover:text-black/80 transition-colors duration-300">
                  {product.name}
                </h3>
                <p className="text-[14px] text-[#666666] leading-[1.6] font-medium">
                  {product.price}
                </p>
              </div>

              {/* Shop Now Button - Consistent height */}
              <a
                href={`/products/${product.id}`}
                className="w-full py-3 px-8 rounded-full bg-black text-white text-[12px] font-semibold uppercase tracking-[0.1em] text-center transition-all duration-300 ease-out hover:bg-[#333333] hover:scale-[1.02] active:scale-[0.98]"
              >
                Shop now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}