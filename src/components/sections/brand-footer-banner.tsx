import React from 'react';
import Image from 'next/image';

/**
 * BrandFooterBanner Component
 * 
 * Clones the "MADE FOR REAL LIFE" section with a dark brown background,
 * featuring a large heading and a supporting two-image lifestyle composition.
 * 
 * Base Styles used from globals.css and high_level_design:
 * - Background: #4A392F (var(--primary))
 * - Typography: GT Standard Medium (Inter fallback), Uppercase
 * - Padding: 80px Vertical
 */
const BrandFooterBanner = () => {
  // Asset provided in the prompt
  const mainImage = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/combo_banner_1-29.jpg";

  return (
    <section className="relative w-full bg-[#4A392F] overflow-hidden py-[80px] md:py-[100px]">
      <div className="container mx-auto px-5 lg:px-10 max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          
          {/* Left Side: Lifestyle Image Composition */}
          <div 
            className="relative flex items-end justify-center lg:justify-start space-x-4 md:space-x-8 h-[400px] md:h-[600px]"
            data-aos="fade-up"
          >
            {/* Main Lifestyle Image */}
            <div className="relative w-[180px] md:w-[280px] h-[300px] md:h-[450px] overflow-hidden grayscale-[20%] opacity-90 transition-opacity duration-700 hover:opacity-100">
              <Image
                src={mainImage}
                alt="Made for real life lifestyle"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 180px, 280px"
              />
            </div>
            
            {/* Offset Secondary Image (Reusing same asset to simulate the multi-image look from screenshots) */}
            <div className="relative w-[150px] md:w-[240px] h-[250px] md:h-[380px] overflow-hidden grayscale-[10%] mb-12 opacity-80 transition-opacity duration-700 hover:opacity-100">
              <Image
                src={mainImage}
                alt="Lifestyle detail"
                fill
                className="object-cover object-right"
                sizes="(max-width: 768px) 150px, 240px"
              />
            </div>
          </div>

          {/* Right Side: Typography Content */}
          <div 
            className="flex flex-col justify-center text-center lg:text-left text-white"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <span className="font-small-caps text-[10px] md:text-[12px] tracking-[0.2em] mb-4 opacity-70">
              DESI MINIMALS
            </span>
            <h2 className="text-[40px] md:text-[64px] lg:text-[72px] font-semibold leading-[1.1] mb-6 tracking-tight uppercase">
              MADE FOR <br className="hidden md:block" /> REAL LIFE.
            </h2>
            <p className="text-[16px] md:text-[18px] font-normal leading-relaxed opacity-80 max-w-[450px] mx-auto lg:mx-0">
              Clothing for the everyday. Designed for the real moments, real people, and real comfortable days.
            </p>
            
            <div className="mt-10">
              <a 
                href="/collections/t-shirts" 
                className="inline-block border border-white text-white px-10 py-4 rounded-full text-[12px] font-semibold uppercase tracking-[0.15em] transition-all duration-400 hover:bg-white hover:text-[#4A392F]"
              >
                Explore More
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Grain Overlay for visual texture consistency */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]"></div>
    </section>
  );
};

export default BrandFooterBanner;