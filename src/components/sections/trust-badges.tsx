import React from 'react';
import { Tag, Truck, Box } from 'lucide-react';

const TrustBadges = () => {
  const badges = [
    {
      title: "GET 10% OFF",
      description: "Avail 10% Off on your first purchase. Code - ",
      code: "GIVEME10",
      icon: (
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[45px] h-[45px] text-[#F48F5E]"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20.5 11.5L44.5 35.5L34.5 45.5L10.5 21.5V11.5H20.5Z" />
          <path d="M15.5 16.5H15.51" strokeWidth="3" />
          <path d="M44.5 35.5L53.5 26.5L34.5 7.5L25.5 16.5" />
        </svg>
      ),
    },
    {
      title: "FREE SHIPPING",
      description: "Free shipping on all orders. We ship within 48 hours.",
      icon: (
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[45px] h-[45px] text-[#F48F5E]"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="10" y="24" width="34" height="20" />
          <path d="M44 28H54L58 36V44H44V28Z" />
          <circle cx="20" cy="48" r="4" />
          <circle cx="50" cy="48" r="4" />
          <path d="M4 30H8M2 36H10M6 42H8" />
        </svg>
      ),
    },
    {
      title: "EASY EXCHANGES & RETURNS*",
      description: "Not satisfied with the product? Return within 14 days of delivery. ",
      linkText: "(Read More)",
      icon: (
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[45px] h-[45px] text-[#F48F5E]"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M32 10L10 20L32 30L54 20L32 10Z" />
          <path d="M10 20V44L32 54L54 44V20" />
          <path d="M32 30V54" />
          <path d="M54 20L32 30L10 20" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-white py-[80px] px-5 sm:px-10">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {badges.map((badge, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="mb-4 flex items-center justify-center min-h-[50px]">
                {badge.icon}
              </div>
              
              <h3 className="font-display font-bold text-sm tracking-[0.1em] text-[#1A1A1A] mb-3 uppercase">
                {badge.title}
              </h3>
              
              <p className="text-[13px] leading-[1.6] text-[#707070] font-body max-w-[280px]">
                {badge.description}
                {badge.code && (
                  <span className="font-bold text-[#1A1A1A]">{badge.code}</span>
                )}
                {badge.linkText && (
                  <a 
                    href="#" 
                    className="underline hover:text-[#1A1A1A] transition-colors"
                  >
                    {badge.linkText}
                  </a>
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;