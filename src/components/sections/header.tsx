"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Search, User, ShoppingBag, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const blackLogo = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/Full_Black_Logo-1.png";
  const whiteLogo = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/Full_White_Logo-5.png";

  const navLinks = [
    { name: "Everyday Winter", href: "/pages/everyday-winter" },
    { 
      name: "Topwear", 
      href: "/collections/t-shirts",
      dropdown: ["Relaxed Fit T-shirts", "Box Fit T-shirts", "Slim Fit T-shirts", "Polos", "Hoodies/Sweatshirts", "Jackets"]
    },
    { 
      name: "Bottomwear", 
      href: "/collections/bottomwear",
      dropdown: ["Live-In Pants", "Lounge Pants", "Relaxed Chinos", "Trousers"]
    },
    { 
      name: "Accessories", 
      href: "#",
      dropdown: ["Caps", "Bags & Wallets"]
    },
    { name: "Exclusive Bundles", href: "/pages/exclusive-bundles-2" },
  ];

  return (
    <div className="fixed top-0 left-0 w-full z-50">
      {/* Announcement Bar */}
      <div className="marquee-container h-[35px] flex items-center bg-[#4a392f] text-white">
        <div className="marquee-content">
          {[...Array(6)].map((_, i) => (
            <span key={i} className="text-[11px] font-[500] uppercase tracking-[0.1em] whitespace-nowrap">
              The Year-End Reset | Flat 15% Off on all orders | Just add to cart! | Limited time only.
            </span>
          ))}
        </div>
      </div>

      {/* Main Navigation */}
      <header
        className={cn(
          "transition-all duration-400 ease-out border-b border-transparent",
          isScrolled 
            ? "bg-white py-3 shadow-sm border-gray-100" 
            : "bg-transparent py-5"
        )}
      >
        <div className="container mx-auto px-5 lg:px-10 flex items-center justify-between">
          {/* Logo Section */}
          <div className="flex-1 lg:flex-none">
            <a href="/" className="block relative h-[25px] w-[140px] md:h-[35px] md:w-[150px]">
              <Image
                src={isScrolled ? blackLogo : whiteLogo}
                alt="Desi Minimals"
                fill
                className="object-contain transition-opacity duration-300"
                priority
              />
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
              <div key={link.name} className="group relative">
                <a
                  href={link.href}
                  className={cn(
                    "flex items-center gap-1 text-[15px] font-[400] transition-colors duration-300",
                    isScrolled ? "text-black" : "text-white",
                    "hover:opacity-70"
                  )}
                >
                  {link.name}
                  {link.dropdown && <ChevronDown size={14} strokeWidth={1.5} />}
                </a>
                
                {/* Simple Dropdown (Mockup Implementation) */}
                {link.dropdown && (
                  <div className="absolute top-full left-0 pt-4 hidden group-hover:block">
                    <div className="bg-white border border-gray-100 shadow-xl min-w-[200px] py-4 rounded-sm">
                      {link.dropdown.map((item) => (
                        <a
                          key={item}
                          href="#"
                          className="block px-6 py-2 text-[13px] text-black hover:bg-gray-50 transition-colors"
                        >
                          {item}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Icon Utilities */}
          <div className="flex items-center gap-5 md:gap-6 flex-1 lg:flex-none justify-end">
            <button 
              className={cn("transition-colors", isScrolled ? "text-black" : "text-white")}
              aria-label="Search"
            >
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button 
              className={cn("transition-colors hidden md:block", isScrolled ? "text-black" : "text-white")}
              aria-label="Account"
            >
              <User size={20} strokeWidth={1.5} />
            </button>
            <button 
              className={cn("transition-colors relative", isScrolled ? "text-black" : "text-white")}
              aria-label="Cart"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              <span className={cn(
                "absolute -top-1 -right-2 text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center",
                isScrolled ? "bg-[#4a392f] text-white" : "bg-white text-black"
              )}>
                0
              </span>
            </button>
            {/* Mobile Menu Icon (Handled by the floating menu usually, but adding for header completeness) */}
            <button className="lg:hidden">
               <div className={cn("w-6 h-[2px] mb-1.5 transition-colors", isScrolled ? "bg-black" : "bg-white")}></div>
               <div className={cn("w-6 h-[2px] transition-colors", isScrolled ? "bg-black" : "bg-white")}></div>
            </button>
          </div>
        </div>
      </header>
      
      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-content {
          display: flex;
          animation: marquee 30s linear infinite;
          gap: 60px;
          padding-right: 60px;
        }
        .marquee-container:hover .marquee-content {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default Header;