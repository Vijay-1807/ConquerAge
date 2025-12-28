"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Search, User, ShoppingBag, ChevronDown } from "lucide-react";

/**
 * Assets from provided list:
 * - Full_Black_Logo-1.png (for solid state)
 * - Full_White_Logo-5.png (for transparent/hero state)
 */
const ASSETS = {
  blackLogo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/Full_Black_Logo-1.png",
  whiteLogo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/Full_White_Logo-5.png",
};

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Everyday Winter", href: "/pages/everyday-winter" },
    { label: "Topwear", href: "/collections/t-shirts", hasDropdown: true },
    { label: "Bottomwear", href: "/collections/bottomwear", hasDropdown: true },
    { label: "Accessories", href: "/collections/accessories", hasDropdown: true },
    { label: "Exclusive Bundles", href: "/pages/exclusive-bundles-2" },
  ];

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-[#4A392E] text-white overflow-hidden py-[10px] whitespace-nowrap z-[101] relative border-b border-white/10">
        <div className="animate-marquee flex gap-10 px-10 text-[11px] font-bold tracking-[0.1em] uppercase">
          {[...Array(6)].map((_, i) => (
            <span key={i}>
              The Year-End Reset | Flat 15% Off on all orders | Just add to cart! | Limited time only.
            </span>
          ))}
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`fixed top-[40px] left-0 w-full h-[80px] z-[100] transition-all duration-300 transform-gpu ${
          isScrolled
            ? "bg-white translate-y-[-40px] shadow-sm text-[#111111]"
            : "bg-transparent text-white"
        }`}
      >
        <div className="container h-full flex items-center justify-between px-5 md:px-[40px] max-w-[1400px]">
          {/* Logo Section */}
          <div className="flex-1 flex items-center">
            <a href="/" className="relative block w-[120px] md:w-[140px] h-[40px]">
              <Image
                src={isScrolled ? ASSETS.blackLogo : ASSETS.whiteLogo}
                alt="Desi Minimals"
                fill
                className="object-contain transition-opacity duration-300"
                priority
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center justify-center gap-[30px] flex-[2]">
            {navItems.map((item) => (
              <div key={item.label} className="relative group py-2">
                <a
                  href={item.href}
                  className="text-[13px] font-medium tracking-wide flex items-center gap-1 hover:opacity-70 transition-opacity"
                >
                  {item.label}
                  {item.hasDropdown && (
                    <ChevronDown className="w-3 h-3 translate-y-[1px]" strokeWidth={2.5} />
                  )}
                </a>
                {/* Simplified dropdown placeholder for UI clone accuracy */}
                {item.hasDropdown && (
                  <div className="absolute top-full left-0 pt-4 hidden group-hover:block">
                    <div className="bg-white text-[#111111] shadow-xl p-6 min-w-[220px] border border-gray-100 flex flex-col gap-3">
                      <div className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-1">Explore</div>
                      <a href="#" className="text-[14px] hover:translate-x-1 transition-transform">New Arrivals</a>
                      <a href="#" className="text-[14px] hover:translate-x-1 transition-transform">Best Sellers</a>
                      <a href="#" className="text-[14px] hover:translate-x-1 transition-transform">View All</a>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="flex-1 flex items-center justify-end gap-5 md:gap-7">
            <a
              href="/account"
              className="hover:opacity-70 transition-opacity hidden md:block"
              aria-label="Account"
            >
              <User className="w-[22px] h-[22px]" strokeWidth={1.5} />
            </a>
            <button
              className="hover:opacity-70 transition-opacity"
              aria-label="Search"
            >
              <Search className="w-[22px] h-[22px]" strokeWidth={1.5} />
            </button>
            <a
              href="/cart"
              className="hover:opacity-70 transition-opacity flex items-center gap-1"
              aria-label="Cart"
            >
              <div className="relative">
                <ShoppingBag className="w-[22px] h-[22px]" strokeWidth={1.5} />
                <span className="absolute -top-1 -right-2 bg-[#4A392E] text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full border border-white/20">
                  0
                </span>
              </div>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Sticky Menu Button (Pill Style) */}
      <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 overflow-hidden ${isScrolled ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
        <button className="bg-[#4A392E] text-white px-8 py-3.5 rounded-full flex items-center gap-2.5 shadow-2xl hover:scale-105 active:scale-95 transition-all">
          <div className="flex flex-col gap-1 w-4">
            <div className="h-[2px] w-full bg-white"></div>
            <div className="h-[2px] w-2/3 bg-white"></div>
          </div>
          <span className="text-[12px] font-bold uppercase tracking-[0.15em]">Menu</span>
        </button>
      </div>

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </>
  );
};

export default Header;