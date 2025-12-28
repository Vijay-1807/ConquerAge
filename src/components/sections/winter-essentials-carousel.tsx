import React from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * WinterEssentialsCarousel Component
 * 
 * A pixel-perfect clone of the "WINTER ESSENTIALS" product slider section.
 * Features a horizontal grid of product cards with exact typography,
 * colors (#4A392E), and layout from the provided design system and screenshots.
 */

const products = [
  {
    id: 'black-hoodie',
    title: 'Live-In Hoodie — Black',
    price: '₹ 2,590.00',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2616_ebee920a-d75f-4f7e-bf10-038212c1a4bc-10.jpg',
    link: '#',
  },
  {
    id: 'dark-brown-hoodie',
    title: 'Live-In Hoodie — Dark Brown',
    price: '₹ 2,590.00',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2578-9.jpg',
    link: '#',
  },
  {
    id: 'light-grey-hoodie',
    title: 'Live-In Hoodie — Light Grey',
    price: '₹ 2,590.00',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2937-8.jpg',
    link: '#',
  },
];

const ProductCard = ({ product }: { product: typeof products[0] }) => {
  return (
    <div className="flex flex-col group cursor-pointer">
      <div className="overflow-hidden aspect-[4/5] relative bg-[#F5F5F5]">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="pt-[15px] pb-[10px] space-y-[2px]">
        <h3 className="text-[14px] font-semibold uppercase tracking-wider text-[#111111]">
          {product.title}
        </h3>
        <p className="text-[14px] text-[#111111]">
          {product.price}
        </p>
      </div>
      <a
        href={product.link}
        className="mt-[10px] w-full bg-[#4A392E] text-white py-[12px] text-[12px] font-semibold uppercase tracking-[0.1em] text-center rounded-[50px] transition-colors hover:bg-[#3d2f26]"
      >
        Shop now
      </a>
    </div>
  );
};

export default function WinterEssentialsCarousel() {
  return (
    <section className="py-[60px] md:py-[80px] px-5 bg-white">
      <div className="max-width-[1400px] mx-auto container px-0">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-[40px] md:mb-[50px]">
          <h2 className="text-[32px] md:text-[48px] font-semibold uppercase tracking-[-0.02em] font-display text-[#111111]">
            WINTER ESSENTIALS
          </h2>
          
          {/* Navigation Controls */}
          <div className="flex items-center gap-2">
            <button 
              className="w-10 h-10 rounded-full border border-[#eeeeee] flex items-center justify-center text-[#111111] bg-[#4A392E] text-white hover:bg-[#3d2f26] transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft size={20} strokeWidth={1.5} />
            </button>
            <button 
              className="w-10 h-10 rounded-full border border-[#eeeeee] flex items-center justify-center text-[#111111] bg-[#4A392E] text-white hover:bg-[#3d2f26] transition-colors"
              aria-label="Next"
            >
              <ChevronRight size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Products Grid / Carousel */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px] md:gap-[30px]">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}