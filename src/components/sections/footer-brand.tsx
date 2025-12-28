import Image from 'next/image';

const FooterBrand = () => {
  return (
    <section className="bg-[#4A382D] text-white py-[80px] md:py-[100px]">
      <div className="container px-[20px] md:px-[80px]">
        <div className="flex flex-col md:flex-row items-center md:items-end gap-[40px] md:gap-[80px]">
          {/* Portrait Images Placeholders */}
          <div className="flex items-end gap-[15px] md:gap-[25px] w-full md:w-auto">
            <div className="relative w-[150px] h-[210px] md:w-[260px] md:h-[360px] bg-[#5B493D] overflow-hidden">
              {/* Using a placeholder since specific assets for these portrait boxes aren't in the list, but maintain hierarchy */}
              <div className="w-full h-full opacity-50 bg-[#3D2E25]" />
            </div>
            <div className="relative w-[180px] h-[250px] md:w-[310px] md:h-[430px] bg-[#5B493D] overflow-hidden">
              <div className="w-full h-full opacity-50 bg-[#3D2E25]" />
            </div>
          </div>

          {/* Brand Statement Text */}
          <div className="flex flex-col mb-[20px] md:mb-[40px] text-left">
            <span className="text-[11px] md:text-[12px] font-semibold tracking-[0.2em] uppercase text-white/60 mb-2">
              DESI MINIMALS
            </span>
            <h2 className="text-[40px] md:text-[64px] font-bold leading-[1.1] tracking-tight uppercase mb-4">
              MADE FOR REAL LIFE.
            </h2>
            <p className="text-[14px] md:text-[16px] text-white/70 font-normal">
              Clothing for the everyday.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FooterBrand;