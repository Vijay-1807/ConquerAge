import React from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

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
    id: '1',
    name: 'Live-In Hoodie — Black',
    price: '₹ 2,590.00',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2616_ebee920a-d75f-4f7e-bf10-038212c1a4bc-10.jpg',
  },
  {
    id: '2',
    name: 'Live-In Hoodie — Dark Brown',
    price: '₹ 2,590.00',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2385_0e5f3527-aee2-4cc8-8f05-2c61666b0f20-11.jpg',
  },
  {
    id: '3',
    name: 'Live-In Hoodie — Light Grey',
    price: '₹ 2,590.00',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2405_257caa55-6dc3-49ba-bcb1-8ed055af2ee8-12.jpg',
  },
];

export default function WinterEssentialsCarousel() {
  return (
    <section className="bg-white py-[80px]">
      <div className="container px-[20px] max-w-[1440px] mx-auto">
        {/* Header Section */}
        <div className="flex items-center justify-between mb-[40px]">
          <h2 className="text-[24px] md:text-[32px] font-semibold uppercase tracking-[0.02em] leading-[1.2]">
            Winter Essentials
          </h2>
          <div className="flex gap-[12px]">
            <button 
              className="w-[36px] h-[36px] flex items-center justify-center rounded-full bg-primary text-white transition-opacity hover:opacity-80"
              aria-label="Previous slide"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              className="w-[36px] h-[36px] flex items-center justify-center rounded-full bg-primary text-white transition-opacity hover:opacity-80"
              aria-label="Next slide"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Product Carousel Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px]">
          {products.map((product) => (
            <div key={product.id} className="group flex flex-col">
              {/* Product Image */}
              <div className="relative aspect-[4/5] overflow-hidden mb-[16px]">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              {/* Product Info */}
              <div className="flex flex-col mb-[24px]">
                <h3 className="text-[14px] font-semibold uppercase tracking-[0.05em] leading-[1.2] mb-[4px]">
                  {product.name}
                </h3>
                <p className="text-[14px] text-text-secondary leading-[1.6]">
                  {product.price}
                </p>
              </div>

              {/* Shop Now Button */}
              <a
                href={`/products/${product.id}`}
                className="w-full py-[12px] px-[32px] rounded-full bg-primary text-white text-[12px] font-semibold uppercase tracking-[0.1em] text-center transition-all duration-400 ease-out hover:opacity-90"
              >
                Shop now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}