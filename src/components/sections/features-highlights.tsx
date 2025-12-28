"use client";

import React from 'react';
import { Tag, Truck, Box } from 'lucide-react';

const FeaturesHighlights = () => {
  const features = [
    {
      icon: (
        <Tag 
          className="text-[#FFB38E]" 
          strokeWidth={1.2} 
          size={54} 
          style={{ transform: 'rotate(-45deg)' }}
        />
      ),
      title: "Get 10% Off",
      description: (
        <>
          Avail 10% Off on your first purchase.<br />
          Code - <span className="font-bold">GIVEME10</span>
        </>
      ),
    },
    {
      icon: (
        <Truck 
          className="text-[#FFB38E]" 
          strokeWidth={1.2} 
          size={54} 
        />
      ),
      title: "Free Shipping",
      description: "Free shipping on all orders. We ship within 48 hours.",
    },
    {
      icon: (
        <Box 
          className="text-[#FFB38E]" 
          strokeWidth={1.2} 
          size={54} 
        />
      ),
      title: "Easy Exchanges & Returns*",
      description: (
        <>
          Not satisfied with the product? Return within 14 days of delivery.{" "}
          <a href="#" className="underline">(Read More)</a>
        </>
      ),
    },
  ];

  return (
    <section className="bg-white py-[80px] md:py-[100px] border-t border-[#EEEEEE]">
      <div className="container max-w-[1400px] mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-12 md:gap-x-12">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center group"
            >
              <div className="mb-6 h-[60px] flex items-center justify-center">
                {feature.icon}
              </div>
              
              <h3 className="text-[#111111] font-display text-[14px] font-semibold uppercase tracking-[0.1em] mb-4">
                {feature.title}
              </h3>
              
              <p className="text-[#666666] text-[13px] leading-[1.6] max-w-[280px]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .font-display {
          font-family: 'Inter', sans-serif;
        }
      `}</style>
    </section>
  );
};

export default FeaturesHighlights;