import React from 'react';
import Image from 'next/image';

const HeroSection = () => {
  // Asset source from provided list
  const heroImage = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/christmas_banner_1-7.jpg";

  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden flex items-end justify-center">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImage}
          alt="Year-End Reset Hero"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Subtle Dark Gradient Overlay for readability - based on art direction */}
        <div 
          className="absolute inset-0 bg-black/20" 
          style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.4) 100%)' }}
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-[1400px] px-5 pb-[10%] text-center text-white">
        <div 
          className="flex flex-col items-center justify-center space-y-4"
          data-aos="fade-up"
        >
          {/* Header 1: GT Standard Condensed / Impact-style (modeled by font-display and h1 class) */}
          <h1 
            className="font-display font-bold uppercase tracking-[-0.04em] leading-[1.0]"
            style={{ 
              fontSize: 'clamp(48px, 8vw, 100px)',
              textShadow: '0 2px 10px rgba(0,0,0,0.2)'
            }}
          >
            YEAR-END RESET
          </h1>

          {/* Subtext */}
          <p 
            className="font-body text-[14px] md:text-[16px] font-normal tracking-[0.02em] leading-[1.6] opacity-90"
            style={{ maxWidth: '600px' }}
          >
            Limited-time benefits available. Just add to cart!
          </p>
        </div>
      </div>
      
      {/* Visual Anchor / Just Add to Cart CTA (Subtle hint) */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
        <div className="w-[1px] h-12 bg-white/40 mx-auto mb-4"></div>
      </div>
    </section>
  );
};

export default HeroSection;