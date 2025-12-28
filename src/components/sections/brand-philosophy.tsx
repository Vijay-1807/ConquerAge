import React from 'react';

const BrandPhilosophy = () => {
  return (
    <section 
      className="w-full bg-[#4A392F] text-[#FFFFFF] py-[60px] md:py-[80px] px-5 flex flex-col items-center justify-center text-center"
      style={{
        backgroundColor: '#4A392F',
        minHeight: '280px'
      }}
    >
      <div className="max-w-[1440px] mx-auto w-full">
          {/* Main Heading */}
          <h2 
            className="text-[28px] md:text-[36px] lg:text-[44px] font-bold leading-[1.1] tracking-[-0.03em] uppercase mb-4 md:mb-6"
            style={{
              fontFamily: 'Inter, sans-serif',
            }}
          >
            You don’t need louder clothes.
          </h2>
          
          {/* Subtext */}
          <p 
            className="text-[16px] md:text-[20px] font-medium opacity-90 leading-[1.6]"
            style={{
              fontFamily: 'Inter, sans-serif',
            }}
          >
            You need clothes that fit your life.
          </p>
      </div>

      {/* Hidden for screen readers but provides the extra context from content if needed for layout flow, 
          though the visual design instruction focuses specifically on the brown banner shown in screenshot 4 */}
      <div className="sr-only">
        Made to be lived in, not shown off.
        From commutes to late nights.
        Clothes that keep up with life.
      </div>
    </section>
  );
};

export default BrandPhilosophy;