"use client";

import React from 'react';
import { Mail, Instagram, Facebook, Linkedin, Youtube, Square } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full font-body bg-white">
      {/* Narrative Section - Brown Background */}
      <section className="bg-[#4a392f] py-[80px] px-5 sm:px-10 overflow-hidden">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-center gap-10 md:gap-20">
          <div className="flex gap-4 sm:gap-6 order-2 md:order-1">
            <div className="w-[180px] md:w-[240px] aspect-[4/5] bg-[#534339]" />
            <div className="w-[180px] md:w-[240px] aspect-[4/5] bg-[#534339]" />
          </div>
          <div className="text-white flex flex-col order-1 md:order-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-4 text-[#9b896b]">
              Desi Minimals
            </span>
            <h2 className="text-[32px] sm:text-[40px] font-semibold uppercase leading-tight mb-4 tracking-[0.05em]">
              Made for real life.
            </h2>
            <p className="text-[16px] text-white/80 max-w-[300px]">
              Clothing for the everyday.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter Signup - Tan Background */}
      <section className="bg-[#9b896b] py-20 px-5">
        <div className="max-w-[1440px] mx-auto text-center">
          <h2 className="text-white text-[24px] sm:text-[32px] font-normal mb-8 lowercase tracking-normal">
            Join the family
          </h2>
          <form className="max-w-[400px] mx-auto relative group">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-transparent border-b border-white/40 pb-3 text-white placeholder:text-white/60 focus:outline-none focus:border-white transition-colors text-[14px]"
              required
            />
            <button
              type="submit"
              className="absolute right-0 bottom-3 text-white/80 hover:text-white transition-colors"
              aria-label="Subscribe"
            >
              <Mail size={18} />
            </button>
          </form>
        </div>
      </section>

      {/* Social and Legal Section - White Background */}
      <section className="bg-white py-12 px-5 border-t border-[#e8e8e8]">
        <div className="max-w-[1440px] mx-auto">
          {/* Social Icons */}
          <div className="flex justify-center gap-4 mb-16">
            <a href="#" className="w-10 h-10 rounded-full border border-black flex items-center justify-center hover:bg-black hover:text-white transition-all">
              <Instagram size={18} strokeWidth={1.5} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-black flex items-center justify-center hover:bg-black hover:text-white transition-all">
              <Facebook size={18} strokeWidth={1.5} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-black flex items-center justify-center hover:bg-black hover:text-white transition-all">
              {/* X / Twitter Icon */}
              <svg 
                viewBox="0 0 24 24" 
                width="16" 
                height="16" 
                stroke="currentColor" 
                fill="none" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M4 4l11.733 16h4.267l-11.733-16zM4 20l6.768-6.768m2.46-2.46L20 4" />
              </svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-black flex items-center justify-center hover:bg-black hover:text-white transition-all">
              <Linkedin size={18} strokeWidth={1.5} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-black flex items-center justify-center hover:bg-black hover:text-white transition-all">
              <Youtube size={18} strokeWidth={1.5} />
            </a>
          </div>

          {/* Privacy Cookie Overlay Replacement (Simplified Version as specified in design) */}
          <div className="max-w-[800px] mx-auto bg-[#faf4ec] border border-[#f5e6d3] p-6 lg:p-8 rounded-sm shadow-sm">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-left w-full">
                <h4 className="font-semibold text-[16px] mb-2">We value your privacy</h4>
                <p className="text-[13px] text-[#666] leading-relaxed">
                  We use cookies and other technologies to personalize your experience, perform marketing, and collect analytics. Learn more in our{' '}
                  <a href="#" className="underline decoration-1 underline-offset-4 font-medium">Privacy Policy.</a>
                </p>
              </div>
              <div className="flex gap-2 w-full md:w-auto shrink-0">
                <button className="text-[12px] font-semibold underline underline-offset-4 px-4 py-2 hover:bg-black/5 rounded-md transition-colors">
                  Manage preferences
                </button>
                <button className="text-[12px] font-semibold bg-[#f7cd8b] px-8 py-2 border border-[#e5bc7a] hover:bg-[#efc27c] transition-colors rounded-[2px] min-w-[100px]">
                  Accept
                </button>
                <button className="text-[12px] font-semibold bg-[#f7cd8b] px-8 py-2 border border-[#e5bc7a] hover:bg-[#efc27c] transition-colors rounded-[2px] min-w-[100px]">
                  Decline
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Floating Menu (Mockup as seen in screenshot) */}
      <div className="fixed bottom-6 left-6 z-50">
        <button className="bg-[#4a392f] text-white px-6 py-4 rounded-full flex items-center gap-3 text-[12px] font-bold tracking-[0.15em] shadow-xl hover:scale-105 transition-transform duration-300">
          <div className="flex flex-col gap-[3px] w-4">
            <div className="h-[2px] w-full bg-white"></div>
            <div className="h-[2px] w-full bg-white"></div>
            <div className="h-[2px] w-full bg-white"></div>
          </div>
          MENU
        </button>
      </div>
    </footer>
  );
};

export default Footer;