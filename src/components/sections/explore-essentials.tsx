import React from 'react';
import Image from 'next/image';

const categories = [
  {
    badge: "WINTER ESSENTIAL",
    title: "Live-In Pants",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2385_0e5f3527-aee2-4cc8-8f05-2c61666b0f20-11.jpg",
    link: "/collections/live-in-hoodies-copy"
  },
  {
    badge: "TOPWEAR",
    title: "Box Fit Tees",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2405_257caa55-6dc3-49ba-bcb1-8ed055af2ee8-12.jpg",
    link: "/collections/cropped-solids"
  },
  {
    badge: "BOTTOMWEAR",
    title: "Lounge Pants",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2244-13.jpg",
    link: "/collections/lounge-pants"
  },
  {
    badge: "TOPWEAR",
    title: "Slim Fit Tees",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2277-14.jpg",
    link: "/collections/core-tees"
  }
];

const ExploreEssentials = () => {
  return (
    <section className="py-[80px] bg-white">
      <div className="container px-[20px] mx-auto max-w-[1440px]">
        {/* Section Header */}
        <div className="text-center mb-[40px]">
          <h2 className="text-[32px] md:text-[48px] font-bold tracking-tight text-[#1A1A1A] leading-tight mb-[12px]">
            EXPLORE EVERYDAY ESSENTIALS
          </h2>
          <p className="text-[16px] md:text-[18px] text-[#707070] font-normal">
            Pieces you'll reach for every morning
          </p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px]">
          {categories.map((category, index) => (
            <div key={index} className="relative group overflow-hidden cursor-pointer">
              {/* Image Aspect Ratio Container (Portrait) */}
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                
                {/* Overlay Text Layer */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <span className="text-[11px] font-bold tracking-[0.1em] text-white uppercase mb-2 drop-shadow-sm">
                    {category.badge}
                  </span>
                  <h3 className="text-[24px] md:text-[28px] font-bold text-white uppercase mb-6 drop-shadow-md">
                    {category.title}
                  </h3>
                  
                  {/* Explore Button */}
                  <a 
                    href={category.link}
                    className="inline-block bg-[#EAC68B] text-[#1A1A1A] px-[24px] py-[8px] rounded-full text-[12px] font-bold tracking-[0.1em] uppercase hover:bg-white transition-colors duration-300"
                  >
                    EXPLORE
                  </a>
                </div>

                {/* Subtle dark overlay for better text readability */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300 pointer-events-none" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreEssentials;