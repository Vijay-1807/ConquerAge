import React from 'react';

const BrandPhilosophy = () => {
  return (
    <section className="flex flex-col w-full">
      {/* Dark Statement Banner */}
      <div 
        className="w-full bg-[#514035] py-16 md:py-24 px-5 text-center flex flex-col items-center justify-center"
        style={{ backgroundColor: 'rgb(81, 64, 53)' }}
      >
        <div className="max-w-[1440px] w-full mx-auto">
          <h2 
            className="text-white text-[24px] md:text-[32px] font-bold leading-tight mb-4 uppercase tracking-tight font-display"
          >
            You don’t need louder clothes.
          </h2>
          <p 
            className="text-white text-[16px] md:text-[18px] font-normal leading-relaxed opacity-90 font-body"
          >
            You need clothes that fit your life.
          </p>
        </div>
      </div>

      {/* Philosophy Columns Section */}
      <div 
        className="w-full bg-white py-20 md:py-32 px-5"
        style={{ backgroundColor: 'rgb(255, 255, 255)' }}
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Column 1 */}
          <div className="flex flex-col items-center text-center">
            <h3 
              className="text-[#D1D1D1] text-[20px] md:text-[24px] font-normal uppercase mb-3 font-display tracking-tight"
              style={{ color: 'rgba(209, 209, 209, 0.8)' }}
            >
              For real people.
            </h3>
            <p 
              className="text-[#707070] text-[14px] md:text-[15px] font-normal leading-relaxed font-body"
            >
              Made to be lived in, not shown off.
            </p>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col items-center text-center">
            <h3 
              className="text-[#D1D1D1] text-[20px] md:text-[24px] font-normal uppercase mb-3 font-display tracking-tight"
              style={{ color: 'rgba(209, 209, 209, 0.8)' }}
            >
              For real moments.
            </h3>
            <p 
              className="text-[#707070] text-[14px] md:text-[15px] font-normal leading-relaxed font-body"
            >
              From commutes to late nights.
            </p>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col items-center text-center">
            <h3 
              className="text-[#D1D1D1] text-[20px] md:text-[24px] font-normal uppercase mb-3 font-display tracking-tight"
              style={{ color: 'rgba(209, 209, 209, 0.8)' }}
            >
              For real days.
            </h3>
            <p 
              className="text-[#707070] text-[14px] md:text-[15px] font-normal leading-relaxed font-body"
            >
              Clothes that keep up with life.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandPhilosophy;