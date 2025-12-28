"use client";

import React from 'react';
import { Mail, Instagram, Facebook, Linkedin, Youtube, Square } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full font-body bg-white">
      {/* Newsletter Signup - Tan Background */}
      <section className="bg-[#9b896b] py-[60px] md:py-[80px] px-5">
        <div className="max-w-[1440px] mx-auto text-center">
          <h2 className="text-white text-[24px] md:text-[32px] font-medium mb-8 uppercase tracking-[0.1em]">
            Join the family
          </h2>
          <form className="max-w-[400px] mx-auto relative group border-b border-white/40 pb-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-transparent text-white placeholder:text-white/60 focus:outline-none transition-colors text-[13px] uppercase tracking-[0.1em]"
              required
            />
            <button
              type="submit"
              className="absolute right-0 bottom-2 text-white/80 hover:text-white transition-colors"
              aria-label="Subscribe"
            >
              <Mail size={18} />
            </button>
          </form>
        </div>
      </section>

      {/* Social and Legal Section - White Background */}
      <section className="bg-white py-12 px-5">
        <div className="max-w-[1440px] mx-auto flex flex-col items-center">
          {/* Social Icons */}
          <div className="flex justify-center gap-6 mb-10">
            <a href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-all text-black">
              <Instagram size={18} strokeWidth={1.5} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-all text-black">
              <Facebook size={18} strokeWidth={1.5} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-all text-black">
              <Square size={18} strokeWidth={1.5} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-all text-black">
              <Linkedin size={18} strokeWidth={1.5} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-all text-black">
              <Youtube size={18} strokeWidth={1.5} />
            </a>
          </div>

          {/* Legal Links */}
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-[10px] uppercase tracking-[0.15em] font-semibold text-[#666666]">
             <a href="#" className="hover:text-black transition-colors">Shipping & Returns</a>
             <a href="#" className="hover:text-black transition-colors">Return/Exchange Portal</a>
             <a href="#" className="hover:text-black transition-colors">Contact Us</a>
             <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
             <a href="#" className="hover:text-black transition-colors">Terms Of Service</a>
          </div>
          <p className="mt-8 text-[10px] uppercase tracking-[0.15em] font-semibold text-[#999999]">
             © 2024 Desi Minimals
          </p>
        </div>
      </section>
    </footer>
  );
};

export default Footer;