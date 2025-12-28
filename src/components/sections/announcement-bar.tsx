"use client";

import React from 'react';

const AnnouncementBar = () => {
  const promoText = "The Year-End Reset | Flat 15% Off on all orders | Just add to cart! | Limited time only.";
  
  // Create a large enough array to ensure seamless looping
  const items = Array(15).fill(promoText);

  return (
    <div 
      className="relative w-full overflow-hidden bg-[#4a392f] py-[10px] sm:py-[12px] z-[100]"
      style={{
        backgroundColor: '#4a392f',
      }}
    >
      <div className="flex whitespace-nowrap">
        <div 
          className="flex animate-marquee shrink-0 items-center"
          style={{
            animation: 'marquee 40s linear infinite',
          }}
        >
          {items.map((text, index) => (
            <span
              key={`first-${index}`}
              className="inline-block text-white font-display text-[11px] font-medium uppercase tracking-[0.12em] px-[30px] sm:px-[40px]"
              style={{
                fontFamily: 'var(--font-display)',
                lineHeight: '1.2',
              }}
            >
              {text}
            </span>
          ))}
        </div>
        <div 
          className="flex animate-marquee shrink-0 items-center"
          aria-hidden="true"
          style={{
            animation: 'marquee 40s linear infinite',
          }}
        >
          {items.map((text, index) => (
            <span
              key={`second-${index}`}
              className="inline-block text-white font-display text-[11px] font-medium uppercase tracking-[0.12em] px-[30px] sm:px-[40px]"
              style={{
                fontFamily: 'var(--font-display)',
                lineHeight: '1.2',
              }}
            >
              {text}
            </span>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        .animate-marquee {
          will-change: transform;
        }
      `}</style>
    </div>
  );
};

export default AnnouncementBar;