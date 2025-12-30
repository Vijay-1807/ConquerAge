"use client";

import React, { useEffect } from 'react';
import { Instagram, Facebook, Linkedin, Youtube } from 'lucide-react';

const Footer = () => {
  useEffect(() => {
    // Load Bebas Neue font
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  return (
    <footer className="w-full font-body bg-white">
      {/* Newsletter Signup - Premium Black Background */}
      <section className="relative bg-[#000000] py-16 md:py-20 lg:py-24 px-5 md:px-8 lg:px-10">
        <div className="relative max-w-[700px] mx-auto">
          <div className="text-center">
            {/* Main Headline */}
            <h2 
              className="text-white text-[48px] sm:text-[56px] md:text-[64px] lg:text-[72px] uppercase mb-6 md:mb-8 leading-[1.1]"
              style={{
                fontFamily: '"Bebas Neue", "Inter", sans-serif',
                letterSpacing: '0.06em',
                fontWeight: 400,
              }}
            >
              JOIN THE FAMILY
          </h2>
            
            {/* Subtext */}
            <p 
              className="text-white text-[14px] md:text-[16px] mb-10 md:mb-12 leading-[1.6] font-normal"
              style={{
                fontFamily: '"Inter", sans-serif',
                letterSpacing: '0.02em',
              }}
            >
              Early access to drops. Members-only releases.
            </p>
            
            {/* Email Form */}
            <form className="mb-8 md:mb-10">
              <div className="relative mb-6 md:mb-8">
            <input
              type="email"
              placeholder="Enter your email"
                  className="w-full bg-transparent text-white border-0 border-b border-white pb-3 focus:outline-none transition-all duration-300 text-[14px] md:text-[15px] placeholder:text-white/60 focus:border-white"
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    letterSpacing: '0.01em',
                  }}
              required
            />
              </div>
              
              {/* CTA Button */}
            <button
              type="submit"
                className="w-full md:w-auto min-w-[280px] bg-white text-black py-4 md:py-5 px-8 md:px-12 text-[12px] md:text-[13px] font-bold uppercase tracking-[0.15em] transition-all duration-300 hover:bg-black hover:text-white hover:border hover:border-white"
                style={{
                  fontFamily: '"Inter", sans-serif',
                  letterSpacing: '0.15em',
                }}
              >
                JOIN THE MOVEMENT
            </button>
          </form>
          </div>
        </div>
      </section>

      {/* Social and Legal Section - White Background */}
      <section className="relative bg-white py-10 md:py-12 lg:py-14 px-5 md:px-8 lg:px-10">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col items-center">
          {/* Social Icons */}
            <div className="flex justify-center gap-3 sm:gap-4 md:gap-5 lg:gap-6 mb-8 md:mb-10">
              <a 
                href="#" 
                className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full border border-[#E8E8E8] flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all duration-400 text-black group"
                aria-label="Instagram"
              >
                <Instagram size={18} strokeWidth={1.5} className="transition-transform duration-400 group-hover:scale-110" />
            </a>
              <a 
                href="#" 
                className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full border border-[#E8E8E8] flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all duration-400 text-black group"
                aria-label="Facebook"
              >
                <Facebook size={18} strokeWidth={1.5} className="transition-transform duration-400 group-hover:scale-110" />
            </a>
              <a 
                href="#" 
                className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full border border-[#E8E8E8] flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all duration-400 text-black group"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} strokeWidth={1.5} className="transition-transform duration-400 group-hover:scale-110" />
            </a>
              <a 
                href="#" 
                className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full border border-[#E8E8E8] flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all duration-400 text-black group"
                aria-label="YouTube"
              >
                <Youtube size={18} strokeWidth={1.5} className="transition-transform duration-400 group-hover:scale-110" />
            </a>
            </div>

            {/* Divider */}
            <div className="w-12 sm:w-14 md:w-16 h-px bg-[#E8E8E8] mb-7 md:mb-8 lg:mb-9" />

            {/* Legal Links */}
            <div className="flex flex-wrap justify-center gap-x-5 sm:gap-x-6 md:gap-x-8 lg:gap-x-10 gap-y-2.5 md:gap-y-3 mb-7 md:mb-8 lg:mb-9">
              <a 
                href="#" 
                className="text-[10px] sm:text-[11px] md:text-[12px] uppercase tracking-[0.15em] font-semibold text-[#666666] hover:text-black transition-colors duration-400 whitespace-nowrap"
              >
                Shipping & Returns
              </a>
              <a 
                href="#" 
                className="text-[10px] sm:text-[11px] md:text-[12px] uppercase tracking-[0.15em] font-semibold text-[#666666] hover:text-black transition-colors duration-400 whitespace-nowrap"
              >
                Return/Exchange Portal
              </a>
              <a 
                href="#" 
                className="text-[10px] sm:text-[11px] md:text-[12px] uppercase tracking-[0.15em] font-semibold text-[#666666] hover:text-black transition-colors duration-400 whitespace-nowrap"
              >
                Contact Us
              </a>
              <a 
                href="#" 
                className="text-[10px] sm:text-[11px] md:text-[12px] uppercase tracking-[0.15em] font-semibold text-[#666666] hover:text-black transition-colors duration-400 whitespace-nowrap"
              >
                Privacy Policy
              </a>
              <a 
                href="#" 
                className="text-[10px] sm:text-[11px] md:text-[12px] uppercase tracking-[0.15em] font-semibold text-[#666666] hover:text-black transition-colors duration-400 whitespace-nowrap"
              >
                Terms Of Service
            </a>
          </div>

            {/* Copyright */}
            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.15em] font-semibold text-[#999999]">
              © 2025 ConquerAge
            </p>
          </div>
        </div>
      </section>
    </footer>
  );
};

export default Footer;