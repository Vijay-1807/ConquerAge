import React from 'react';
import Image from 'next/image';

/**
 * BrandFooterBanner Component
 * 
 * Premium brand story section with black background,
 * featuring elegant typography and refined lifestyle imagery.
 */
const BrandFooterBanner = () => {
  const mainImage = "/swap.png";

  return (
    <section className="relative w-full bg-black overflow-hidden py-[100px] md:py-[140px] lg:py-[160px]">
      {/* Subtle Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.02)_0%,transparent_50%)] pointer-events-none"></div>
      
      <div className="container mx-auto px-5 lg:px-10 max-w-[1440px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Left Side: Lifestyle Image Composition */}
          <div 
            className="relative flex items-end justify-center lg:justify-start space-x-3 md:space-x-6 h-[450px] md:h-[650px] lg:h-[700px]"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            {/* Main Lifestyle Image */}
            <div className="relative w-[200px] md:w-[320px] h-[320px] md:h-[500px] overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10 pointer-events-none"></div>
              <div className="absolute inset-0 border border-white/10 z-10 pointer-events-none"></div>
              <Image
                src={mainImage}
                alt="Premium lifestyle collection"
                fill
                className="object-cover transition-all duration-1000 group-hover:scale-105 group-hover:brightness-110"
                sizes="(max-width: 768px) 200px, 320px"
              />
            </div>
            
            {/* Offset Secondary Image */}
            <div className="relative w-[160px] md:w-[260px] h-[280px] md:h-[420px] overflow-hidden mb-16 group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10 pointer-events-none"></div>
              <div className="absolute inset-0 border border-white/10 z-10 pointer-events-none"></div>
              <Image
                src={mainImage}
                alt="Lifestyle detail"
                fill
                className="object-cover object-right transition-all duration-1000 group-hover:scale-105 group-hover:brightness-110"
                sizes="(max-width: 768px) 160px, 260px"
              />
            </div>
          </div>

          {/* Right Side: Typography Content */}
          <div 
            className="flex flex-col justify-center text-center lg:text-left text-white space-y-6 md:space-y-8"
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-duration="1000"
          >
            {/* Label */}
            <div className="inline-flex items-center space-x-3 mb-2">
              <div className="h-px w-12 bg-white/30"></div>
              <span 
                className="text-[11px] md:text-[13px] tracking-[0.25em] font-medium uppercase opacity-80"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                OUR PHILOSOPHY
              </span>
              <div className="h-px w-12 bg-white/30"></div>
            </div>

            {/* Main Heading */}
            <h2 
              className="text-[48px] md:text-[72px] lg:text-[88px] xl:text-[96px] font-semibold leading-[0.95] mb-4 tracking-[-0.02em] uppercase"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="block">CRAFTED FOR</span>
              <span className="block">EVERYDAY</span>
              <span className="block">ELEGANCE</span>
            </h2>

            {/* Description */}
            <p 
              className="text-[17px] md:text-[19px] lg:text-[20px] font-light leading-[1.7] opacity-85 max-w-[520px] mx-auto lg:mx-0"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Where timeless design meets modern comfort. Each piece is thoughtfully created 
              for those who value quality and effortless style.
            </p>
            
            {/* CTA Button */}
            <div className="mt-8 md:mt-12">
              <a 
                href="/pages/our-story" 
                className="group relative inline-flex items-center justify-center overflow-hidden border border-white/30 text-white px-12 py-5 rounded-full text-[13px] font-semibold uppercase tracking-[0.2em] transition-all duration-500 hover:border-white hover:bg-white/10 backdrop-blur-sm"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <span>View our story</span>
                  <svg 
                    className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandFooterBanner;
