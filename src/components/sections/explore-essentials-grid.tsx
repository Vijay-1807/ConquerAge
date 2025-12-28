import React from 'react';
import Image from 'next/image';

/**
 * ExploreEssentialsGrid Component
 * Clones the "EXPLORE EVERYDAY ESSENTIALS" section with pixel perfect accuracy.
 * Features a category grid with overlay labels and "EXPLORE" buttons.
 */

const categories = [
  {
    id: 1,
    label: "WINTER ESSENTIAL",
    title: "Hoodies & Sweatshirts",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2664-19.jpg",
    link: "/collections/sweatshirts"
  },
  {
    id: 2,
    label: "WINTER ESSENTIAL",
    title: "Live-In Pants",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2556-23.jpg",
    link: "/collections/live-in-hoodies-copy"
  },
    {
      id: 3,
      label: "TOPWEAR",
      title: "Box Fit Tees",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2632-26.jpg",
      link: "/products/half-zip-polo-brown"
    },
  {
    id: 4,
    label: "BOTTOMWEAR",
    title: "Lounge Pants",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2678-27.jpg",
    link: "/collections/lounge-pants"
  }
];

const ExploreEssentialsGrid: React.FC = () => {
  return (
    <section className="bg-white py-[80px]">
      <div className="container px-[20px] max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-[40px]">
          <h2 className="text-[32px] font-semibold tracking-[0.02em] uppercase leading-[1.2] mb-[12px]">
            EXPLORE EVERYDAY ESSENTIALS
          </h2>
          <p className="text-[#666666] text-[16px] leading-[1.6]">
            Pieces you'll reach for every morning
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[20px]">
          {categories.map((category) => (
            <a 
              key={category.id} 
              href={category.link}
              className="group relative block aspect-[3/4] overflow-hidden bg-[#f5f5f5]"
            >
              {/* Category Image */}
              <div className="w-full h-full relative">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                {/* Vignette Overlay for text legibility */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-400"></div>
              </div>

              {/* Text Content Overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <span className="font-semibold text-[10px] tracking-[0.1em] uppercase mb-1">
                  {category.label}
                </span>
                <h3 className="text-[24px] font-semibold uppercase tracking-[0.02em] leading-tight mb-4">
                  {category.title}
                </h3>
                
                {/* Explore Button */}
                <span className="inline-flex items-center justify-center bg-[#F7CD8B] text-black px-[24px] py-[8px] rounded-full text-[10px] font-bold uppercase tracking-[0.1em] transition-all duration-400 hover:bg-white hover:scale-105 shadow-sm opacity-90 group-hover:opacity-100">
                  EXPLORE
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreEssentialsGrid;