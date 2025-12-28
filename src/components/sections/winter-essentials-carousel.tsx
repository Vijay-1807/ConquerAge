"use client";

import React from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Live-In Hoodie — Black',
    price: '₹ 2,590.00',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2937-8.jpg',
    link: '/collections/sweatshirts/products/live-in-hoodie-black'
  },
  {
    id: 2,
    name: 'Live-In Hoodie — Dark Brown',
    price: '₹ 2,590.00',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2578-9.jpg',
    link: '/collections/sweatshirts/products/live-in-hoodie-dark-brown'
  },
  {
    id: 3,
    name: 'Live-In Hoodie — Light Grey',
    price: '₹ 2,590.00',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2616_ebee920a-d75f-4f7e-bf10-038212c1a4bc-10.jpg',
    link: '/collections/sweatshirts/products/live-in-hoodie-light-grey'
  }
];

const WinterEssentialsCarousel = () => {
  return (
    <section className="bg-white py-[80px] overflow-hidden">
      <div className="container mx-auto px-5 max-w-[1440px]">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-[40px]">
          <h2 className="text-[24px] md:text-[32px] font-bold tracking-tight text-[#1A1A1A] uppercase leading-[1.1]">
            Winter Essentials
          </h2>
          <div className="flex gap-2">
            <button 
              className="w-[40px] h-[40px] flex items-center justify-center rounded-full border border-[#E5E5E5] bg-white text-[#4A382D] hover:bg-[#F7F7F7] transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              className="w-[40px] h-[40px] flex items-center justify-center rounded-full  bg-[#4A382D] text-white hover:opacity-90 transition-opacity"
              aria-label="Next slide"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Products Grid/Slider */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-[#F7F7F7]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  priority={product.id === 1}
                />
              </div>
              
              <div className="space-y-1 mb-4">
                <h3 className="text-[14px] font-semibold text-[#1A1A1A] uppercase tracking-wider">
                  {product.name}
                </h3>
                <p className="text-[14px] text-[#707070]">
                  {product.price}
                </p>
              </div>

              <a 
                href={product.link}
                className="inline-block w-full text-center py-[12px] bg-[#4A382D] text-white text-[12px] font-semibold uppercase tracking-[0.1em] rounded-full hover:bg-[#514035] transition-colors"
              >
                Shop now
              </a>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .container {
          width: 100%;
          margin-left: auto;
          margin-right: auto;
          padding-left: 20px;
          padding-right: 20px;
          max-width: 1440px;
        }
      `}</style>
    </section>
  );
};

export default WinterEssentialsCarousel;