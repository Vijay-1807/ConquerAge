import React from 'react';
import Image from 'next/image';

const EverydayWinterCallout = () => {
  // Use the provided asset for the lifestyle image
  const bgImage = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_1947-30.jpg";

  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative h-[600px] md:h-[800px] w-full">
        {/* Background Image with Dark Filter Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src={bgImage}
            alt="Everyday Winter Collection"
            fill
            priority
            className="object-cover object-center brightness-[0.4]"
          />
        </div>

        {/* Centered Content Overlay */}
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-5 text-center text-white">
          <div className="max-w-[1440px] w-full flex flex-col items-center justify-center">
            <h2 
              className="mb-4 text-[42px] leading-[1.1] font-bold uppercase tracking-tight md:text-[64px] lg:text-[72px]"
              style={{ fontFamily: 'var(--font-display)', fontStretch: 'condensed' }}
            >
              Everyday Winter
            </h2>
            
            <p 
              className="mb-8 text-sm md:text-lg font-normal opacity-90"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              A winter made for real life.
            </p>

            <a
              href="/collections/winter-essentials"
              className="inline-block border border-white px-[40px] py-[14px] text-[12px] font-semibold uppercase tracking-[0.15em] transition-colors hover:bg-white hover:text-black"
              style={{ borderRadius: '100px' }}
            >
              Shop Now
            </a>
          </div>
        </div>
      </div>

      {/* Dark Statement Banner (Seamless integration with instructions for split imagery context) */}
      <div className="bg-[#4A382D] py-[60px] px-5 text-center text-white">
        <div className="mx-auto max-w-[1440px]">
          <h3 
            className="mb-2 text-xl font-bold uppercase tracking-tight md:text-2xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            You don’t need louder clothes.
          </h3>
          <p 
            className="text-[13px] font-normal opacity-80 md:text-sm"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            You need clothes that fit your life.
          </p>
        </div>
      </div>
    </section>
  );
};

export default EverydayWinterCallout;