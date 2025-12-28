import React from 'react';
import Image from 'next/image';

/**
 * Hero component for the Desi Minimals website.
 * Features a full-width background image with bold white typography.
 * The design matches the "Premium Minimalism" art direction.
 */
const Hero = () => {
  // Asset URL from the provided assets list
  const heroImage = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/christmas_banner_1-7.jpg";

  return (
    <section className="relative w-full h-[546px] md:h-[100vh] lg:h-[100vh] min-h-[450px] overflow-hidden flex items-end md:items-center justify-center bg-[#1A1A1A]">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImage}
          alt="Year-End Reset Christmas Banner"
          fill
          priority
          className="object-cover object-center brightness-[0.7]"
          sizes="100vw"
        />
        {/* Subtle overlay to ensure text readability */}
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Hero Content Overlay */}
      <div className="relative z-10 w-full max-w-[1440px] px-5 pb-12 md:pb-24 lg:pb-32 text-center text-white">
        <div className="flex flex-col items-center justify-center space-y-4 md:space-y-6">
          {/* Main Heading: Matches Section Headings typography scale (48px, 700, Uppercase, Condensed) */}
          <h2 className="text-[40px] md:text-[64px] lg:text-[80px] font-bold uppercase tracking-[-0.02em] leading-[1.1] font-display">
            YEAR-END Reset
          </h2>
          
          {/* Subheading: Matches "Subheadings" typography scale (18px, 400, Normal) */}
          <p className="text-[14px] md:text-[18px] lg:text-[20px] font-normal tracking-wide max-w-[600px] leading-relaxed">
            Limited-time benefits available. Just add to cart!
          </p>
        </div>
      </div>
      
      {/* Scroll indicator or bottom spacing treatment can be added here if part of specific design, 
          but based on screenshots it's a clean bottom edge with the content centered horizontally/vertically */}
    </section>
  );
};

export default Hero;