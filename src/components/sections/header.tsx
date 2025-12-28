"use client";

import React from 'react';
import Image from 'next/image';
import { Search, User, ShoppingBag, ChevronDown } from 'lucide-react';

/**
 * Header component for Desi Minimals.
 * Features a scrolling announcement bar and a transparent sticky navigation.
 * Designed according to pixel-perfect requirements from the provided design system and HTML.
 */
const Header = () => {
  return (
    <div className="w-full">
      {/* --- Announcement Bar --- */}
      <div className="bg-banner text-white h-[40px] flex items-center overflow-hidden border-b border-white/10">
        <div className="marquee-container">
          <div className="marquee-content flex gap-8 py-2">
            {[...Array(10)].map((_, i) => (
              <span key={i} className="text-ticker whitespace-nowrap px-4 font-body uppercase">
                The Year-End Reset | Flat 15% Off on all orders | Just add to cart! | Limited time only.
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* --- Main Navigation Header --- */}
      {/* Note: Overlay behavior is achieved by relative/absolute positioning in the parent hero container.
          Here we define the header content structure. */}
      <header className="absolute top-[40px] left-0 right-0 z-50 transition-all duration-300">
        <div className="container mx-auto px-5 lg:px-10">
          <div className="flex items-center justify-between h-[80px]">
            
            {/* Logo Section */}
            <div className="flex-shrink-0">
              <a href="/" className="block">
                {/* White Logo for Transparent Overlay */}
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/Full_White_Logo-5.png"
                  alt="Desi Minimals"
                  width={140}
                  height={88}
                  className="w-[100px] md:w-[140px] h-auto object-contain"
                  priority
                />
              </a>
            </div>

            {/* Navigation Menu - Desktop */}
            <nav className="hidden lg:flex items-center space-x-8">
              <a 
                href="/pages/everyday-winter" 
                className="text-white text-[15px] font-medium tracking-wide hover:opacity-80 transition-opacity"
              >
                Everyday Winter
              </a>
              
              <div className="group relative">
                <button className="flex items-center text-white text-[15px] font-medium tracking-wide gap-1 hover:opacity-80 transition-opacity">
                  Topwear <ChevronDown size={14} className="mt-0.5" />
                </button>
                {/* Simplified Dropdown Logic for UI display */}
                <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-3 rounded-sm">
                  <a href="/collections/relaxed-fit-t-shirts" className="block px-6 py-2 text-[14px] text-neutral-dark hover:bg-neutral-100">Relaxed Fit T-shirts</a>
                  <a href="/collections/cropped-solids" className="block px-6 py-2 text-[14px] text-neutral-dark hover:bg-neutral-100">Box Fit T-shirts</a>
                  <a href="/collections/sweatshirts" className="block px-6 py-2 text-[14px] text-neutral-dark hover:bg-neutral-100">Hoodies/Sweatshirts</a>
                </div>
              </div>

              <div className="group relative">
                <button className="flex items-center text-white text-[15px] font-medium tracking-wide gap-1 hover:opacity-80 transition-opacity">
                  Bottomwear <ChevronDown size={14} className="mt-0.5" />
                </button>
              </div>

              <div className="group relative">
                <button className="flex items-center text-white text-[15px] font-medium tracking-wide gap-1 hover:opacity-80 transition-opacity">
                  Accessories <ChevronDown size={14} className="mt-0.5" />
                </button>
              </div>

              <a 
                href="/pages/exclusive-bundles" 
                className="text-white text-[15px] font-medium tracking-wide hover:opacity-80 transition-opacity"
              >
                Exclusive Bundles
              </a>
            </nav>

            {/* Utility Icons */}
            <div className="flex items-center space-x-5 md:space-x-6 text-white">
              <a href="/account" className="hover:opacity-75 transition-opacity">
                <User size={20} strokeWidth={1.5} />
              </a>
              <button className="hover:opacity-75 transition-opacity">
                <Search size={20} strokeWidth={1.5} />
              </button>
              <a href="/cart" className="relative hover:opacity-75 transition-opacity">
                <ShoppingBag size={20} strokeWidth={1.5} />
                {/* Optional Cart Count Badge if desired */}
              </a>
              
              {/* Mobile Menu Icon (Hidden on Desktop) */}
              <button className="lg:hidden">
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
              </button>
            </div>

          </div>
        </div>
      </header>

      <style jsx global>{`
        .marquee-container {
          display: flex;
          overflow: hidden;
          white-space: nowrap;
          width: 100%;
        }

        .marquee-content {
          display: flex;
          animation: marquee 40s linear infinite;
        }

        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .text-ticker {
          font-size: 13px;
          font-weight: 400;
          letter-spacing: 0.05em;
        }
      `}</style>
    </div>
  );
};

export default Header;