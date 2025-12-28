import React from 'react';
import Image from 'next/image';

/**
 * EverydayWinterBanner Component
 * 
 * A full-bleed hero banner featuring a lifestyle image for the "Everyday Winter" collection.
 * It includes a dark vignette overlay for legibility, centered white typography, 
 * and a pill-shaped "SHOP NOW" button.
 */
const EverydayWinterBanner = () => {
  // Asset link from provided list
  const bannerImage = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2937-8.jpg";

  return (
    <section className="relative w-full h-[600px] md:h-[800px] overflow-hidden flex items-center justify-center">
      {/* Full-bleed background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={bannerImage}
          alt="Everyday Winter Collection"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* 30% Dark Vignette Overlay as per design system requirements */}
        <div className="absolute inset-0 bg-black/30 z-10" />
      </div>

      {/* Content Overlay */}
      <div className="relative z-20 text-center px-5 max-w-[1440px] w-full flex flex-col items-center">
        <h2 
          className="text-white font-display text-[40px] md:text-[64px] font-semibold uppercase tracking-wider mb-2 leading-none"
          style={{ letterSpacing: '0.05em' }}
        >
          Everyday Winter
        </h2>
        
        <p 
          className="text-white text-[16px] md:text-[18px] font-normal mb-8 max-w-[600px] leading-relaxed"
          style={{ fontStyle: 'normal' }}
        >
          A winter made for real life.
        </p>

        <a 
          href="/collections/sweatshirts"
          className="btn-pill bg-transparent border border-white text-white hover:bg-white hover:text-black transition-all duration-400 ease-out min-w-[160px]"
          style={{ 
            fontSize: '12px', 
            fontWeight: '600', 
            letterSpacing: '0.15em',
            padding: '14px 40px'
          }}
        >
          SHOP NOW
        </a>
      </div>

      {/* Optional: Responsive anchor for smooth scrolling or section grouping */}
      <div id="everyday-winter-anchor" className="absolute bottom-0 left-0" />
    </section>
  );
};

export default EverydayWinterBanner;