"use client";

import React from 'react';

const AnnouncementBar = () => {
  const announcementText = "The Year-End Reset | Flat 15% Off on all orders | Just add to cart! | Limited time only.";
  
  // We repeat the text multiple times to ensure enough coverage for a seamless marquee effect
  const repeatedText = Array(4).fill(announcementText).join(' \u00a0\u00a0\u00a0\u00a0\u00a0\u00a0 ');

  return (
    <div 
      className="w-full overflow-hidden bg-[#4A382D] py-[10px] sm:py-[12px] relative z-[100]"
      style={{
        backgroundColor: '#4A382D',
      }}
    >
      <div className="flex whitespace-nowrap">
        {/* First marquee content block */}
        <div className="animate-marquee inline-flex shrink-0 items-center">
          <span className="text-white text-[13px] font-normal tracking-[0.05em] uppercase px-4 leading-normal">
            {announcementText} &nbsp;&nbsp;|&nbsp;&nbsp; {announcementText} &nbsp;&nbsp;|&nbsp;&nbsp; {announcementText} &nbsp;&nbsp;|&nbsp;&nbsp; {announcementText}
          </span>
        </div>
        
        {/* Second marquee content block for seamless looping */}
        <div className="animate-marquee inline-flex shrink-0 items-center">
          <span className="text-white text-[13px] font-normal tracking-[0.05em] uppercase px-4 leading-normal">
            {announcementText} &nbsp;&nbsp;|&nbsp;&nbsp; {announcementText} &nbsp;&nbsp;|&nbsp;&nbsp; {announcementText} &nbsp;&nbsp;|&nbsp;&nbsp; {announcementText}
          </span>
        </div>
      </div>

      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default AnnouncementBar;