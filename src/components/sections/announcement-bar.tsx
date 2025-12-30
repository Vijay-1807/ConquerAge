"use client";

import React from 'react';

const AnnouncementBar = () => {
  const promoText = "The Year-End Reset | Flat 15% Off on all orders | Just add to cart! | Limited time only.";
  
  // Create a large enough array to ensure seamless looping
  const items = Array(15).fill(promoText);

  return (
    <div 
      className="relative w-full overflow-hidden py-[10px] sm:py-[12px] z-[100]"
      style={{ backgroundColor: '#000000' }}
    >
      <div className="flex whitespace-nowrap">
        <div 
          className="flex shrink-0 items-center animate-marquee"
        >
          {items.map((text, index) => (
            <span
              key={`first-${index}`}
              className="inline-block font-display text-[11px] font-medium uppercase tracking-[0.12em] px-[30px] sm:px-[40px]"
              style={{
                fontFamily: 'var(--font-display)',
                lineHeight: '1.2',
                color: '#FFFFFF',
              }}
            >
              {text}
            </span>
          ))}
        </div>
        <div 
          className="flex shrink-0 items-center animate-marquee"
          aria-hidden="true"
        >
          {items.map((text, index) => (
            <span
              key={`second-${index}`}
              className="inline-block font-display text-[11px] font-medium uppercase tracking-[0.12em] px-[30px] sm:px-[40px]"
              style={{
                fontFamily: 'var(--font-display)',
                lineHeight: '1.2',
                color: '#FFFFFF',
              }}
            >
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnnouncementBar;
