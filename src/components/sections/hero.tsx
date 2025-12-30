import React from 'react';
import Image from 'next/image';
import { AnimatedText } from '@/components/ui/animated-shiny-text';

/**
 * Hero component for the Desi Minimals website.
 * Features a full-width background image with centered bold text and subtext.
 * Designed based on "Desi Minimalism" aesthetic.
 */
export default function Hero() {
  const backgroundImage = "/Gift Box Logo.png";

  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden flex items-end justify-center">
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

      {/* Content Container - Positioned at Bottom */}
      <div className="relative z-10 container mx-auto px-5 pb-28 sm:pb-32 md:pb-12 lg:pb-16 text-center text-white w-full">
        <div 
          className="flex flex-col items-center justify-center space-y-3 md:space-y-4 lg:space-y-6"
          style={{ transition: 'all 400ms ease-out' }}
        >
          {/* Main Heading: Animated Text */}
          <AnimatedText
            text="Year-End Reset"
            gradientColors="linear-gradient(90deg, #ffffff, #e0e0e0, #ffffff)"
            gradientAnimationDuration={2}
            hoverEffect={true}
            className="py-0"
            textClassName="text-[32px] sm:text-[40px] md:text-[48px] lg:text-[56px] xl:text-[64px] font-semibold uppercase tracking-[-0.02em] leading-[1.1]"
            textStyle={{ fontFamily: 'var(--font-display)' }}
          />

          {/* Subtext: Responsive sizing */}
          <p 
            className="text-xs sm:text-sm md:text-base lg:text-[16px] xl:text-[18px] font-normal tracking-wide animate-in fade-in duration-1000 delay-300 px-4"
            style={{ 
              fontFamily: 'var(--font-body)',
              opacity: 0.9
            }}
          >
            Limited-time benefits available. Just add to cart!
          </p>
        </div>
      </div>
    </section>
  );
}