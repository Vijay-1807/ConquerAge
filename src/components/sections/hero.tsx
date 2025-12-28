import React from 'react';
import Image from 'next/image';

/**
 * Hero component for the Desi Minimals website.
 * Features a full-width background image with centered bold text and subtext.
 * Designed based on "Desi Minimalism" aesthetic.
 */
export default function Hero() {
  const backgroundImage = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/christmas_banner_1-7.jpg";

  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden flex items-center justify-center">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage}
          alt="Year-End Reset Hero Background"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Dark Vignette Overlay for Text Legibility - 30% as per design guidelines */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-5 text-center text-white">
        <div 
          className="flex flex-col items-center justify-center space-y-4 md:space-y-6"
          style={{ transition: 'all 400ms ease-out' }}
        >
          {/* Main Heading: H1 (Hero) - GT Standard Medium, 64px-72px, 600 weight, Uppercase */}
          <h1 
            className="text-[40px] md:text-[64px] lg:text-[72px] font-semibold uppercase tracking-[-0.02em] leading-[1.1] animate-in fade-in slide-in-from-bottom-5 duration-1000"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Year-End Reset
          </h1>

          {/* Subtext: GT Standard Regular, 16px, Smooth fade-in */}
          <p 
            className="text-sm md:text-base lg:text-[18px] font-normal tracking-wide animate-in fade-in duration-1000 delay-300"
            style={{ 
              fontFamily: 'var(--font-body)',
              opacity: 0.9
            }}
          >
            Limited-time benefits available. Just add to cart!
          </p>
        </div>
      </div>

      {/* Optional: Scroll indicator or subtle bottom element if present in layout */}
      <div className="absolute bottom-10 left-0 right-0 flex justify-center z-10">
        {/* Subtle decorative space or anchor point */}
      </div>
    </section>
  );
}