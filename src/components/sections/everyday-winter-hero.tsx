import React from 'react';

const EverydayWinterHero = () => {
  return (
    <section className="relative w-full overflow-hidden" style={{ minHeight: '600px', height: '100vh' }}>
      {/* Background Video Filter/Overlay */}
      <div className="absolute inset-0 z-10 bg-black/30 pointer-events-none" />

      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source
          src="https://desiminimals.com/cdn/shop/videos/c/vp/afe558179e954fe1bab9925fbb3c25ac/afe558179e954fe1bab9925fbb3c25ac.HD-1080p-7.2Mbps-63933834.mp4?v=0"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>

      {/* Content Overlay */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full px-5 text-center text-white">
        <h2 className="font-display text-[clamp(40px,6vw,56px)] font-bold tracking-[-0.03em] uppercase leading-[1.1] mb-2">
          Everyday Winter
        </h2>
        
        <p className="font-body text-[clamp(14px,1.5vw,16px)] font-medium tracking-wide mb-8 opacity-90">
          A winter made for real life.
        </p>

        <a
          href="/collections/everyday-winter"
          className="btn-pill bg-transparent border border-white text-white hover:bg-white hover:text-desi-brown transition-all duration-300 min-w-[160px]"
          style={{ 
            fontSize: '12px', 
            fontWeight: '600', 
            letterSpacing: '0.1em',
            padding: '14px 42px'
          }}
        >
          SHOP NOW
        </a>
      </div>

      {/* Campaign Manifesto Bar (Sub-section) */}
      <div className="absolute bottom-0 left-0 w-full z-30 bg-[#4a392e] py-8 text-center px-5">
        <h3 className="font-display text-white text-[18px] md:text-[22px] font-semibold tracking-normal uppercase mb-1">
          You don’t need louder clothes.
        </h3>
        <p className="text-white/80 text-[12px] md:text-[14px] font-medium tracking-wide">
          You need clothes that fit your life.
        </p>
      </div>
    </section>
  );
};

export default EverydayWinterHero;