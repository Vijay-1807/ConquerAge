"use client";

import React from 'react';
import { Mail, Instagram, Facebook, Twitter, Linkedin, Youtube, X } from 'lucide-react';

const FooterMain = () => {
  return (
    <footer className="w-full flex flex-col items-center">
      {/* Newsletter Section */}
      <section className="w-full bg-[#A38D71] py-[80px] px-[20px] flex flex-col items-center justify-center text-center">
        <h2 className="text-[24px] md:text-[28px] font-normal text-white/90 mb-8 tracking-wide normal-case font-body">
          Join the family
        </h2>
        <div className="w-full max-w-[440px] relative">
          <form className="flex items-center border-b border-white/40 pb-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent border-none text-white placeholder:text-white/60 focus:ring-0 w-full py-2 outline-none text-[15px] font-light"
              required
            />
            <button 
              type="submit" 
              className="text-white/80 hover:text-white transition-colors ml-4"
              aria-label="Subscribe"
            >
              <Mail size={20} strokeWidth={1.5} />
            </button>
          </form>
        </div>
      </section>

      {/* Social Media & Bottom Links Section */}
      <section className="w-full bg-white py-12 px-[20px] flex flex-col items-center">
        <div className="flex items-center gap-6 mb-12">
          <a href="#" className="w-[42px] h-[42px] rounded-full border border-black/10 flex items-center justify-center text-[#1A1A1A] hover:bg-[#F7F7F7] transition-colors">
            <Instagram size={18} strokeWidth={1.5} />
          </a>
          <a href="#" className="w-[42px] h-[42px] rounded-full border border-black/10 flex items-center justify-center text-[#1A1A1A] hover:bg-[#F7F7F7] transition-colors">
            <Facebook size={18} strokeWidth={1.5} />
          </a>
          <a href="#" className="w-[42px] h-[42px] rounded-full border border-black/10 flex items-center justify-center text-[#1A1A1A] hover:bg-[#F7F7F7] transition-colors">
             <span className="font-bold text-sm">X</span>
          </a>
          <a href="#" className="w-[42px] h-[42px] rounded-full border border-black/10 flex items-center justify-center text-[#1A1A1A] hover:bg-[#F7F7F7] transition-colors">
            <Linkedin size={18} strokeWidth={1.5} />
          </a>
          <a href="#" className="w-[42px] h-[42px] rounded-full border border-black/10 flex items-center justify-center text-[#1A1A1A] hover:bg-[#F7F7F7] transition-colors">
            <Youtube size={18} strokeWidth={1.5} />
          </a>
        </div>

        {/* Floating Privacy Banner Style (Static at Bottom) */}
        <div className="w-full max-w-[800px] mb-8">
            <div className="bg-[#FFF8E7] border border-[#FDE6B0] p-6 rounded-[4px] shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-left">
                    <h3 className="text-[16px] font-bold text-[#1A1A1A] mb-1 tracking-normal normal-case">We value your privacy</h3>
                    <p className="text-[13px] text-[#707070] leading-relaxed max-w-[500px]">
                        We use cookies and other technologies to personalize your experience, perform marketing, and collect analytics. Learn more in our <a href="#" className="underline decoration-black/20 underline-offset-2">Privacy Policy.</a>
                    </p>
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <button className="flex-1 md:flex-none px-4 py-2 text-[12px] font-semibold text-[#1A1A1A] hover:underline underline-offset-4">
                        Manage preferences
                    </button>
                    <button className="flex-1 md:flex-none px-8 py-2.5 bg-[#FBCF74] hover:bg-[#EAC68B] text-[#1A1A1A] text-[12px] font-bold rounded-[4px] transition-colors">
                        Accept
                    </button>
                    <button className="flex-1 md:flex-none px-8 py-2.5 bg-[#FBCF74] hover:bg-[#EAC68B] text-[#1A1A1A] text-[12px] font-bold rounded-[4px] transition-colors">
                        Decline
                    </button>
                </div>
            </div>
        </div>

        {/* Copyright or Legal Footer Info (Optional base) */}
        <div className="text-[11px] text-[#707070] uppercase tracking-[0.1em] font-medium pt-4">
          © {new Date().getFullYear()} Desi Minimals. All Rights Reserved.
        </div>
      </section>
    </footer>
  );
};

export default FooterMain;