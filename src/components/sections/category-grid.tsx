import React from 'react';
import Image from 'next/image';

interface CategoryItemProps {
  category: string;
  title: string;
  image: string;
  link: string;
}

const CategoryItem: React.FC<CategoryItemProps> = ({ category, title, image, link }) => {
  return (
    <a 
      href={link} 
      className="group relative block overflow-hidden aspect-[3/4] md:aspect-[4/5] w-full"
    >
      <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          priority
        />
      </div>
      
      {/* Overlay Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-10">
        <p className="text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.1em] mb-2 opacity-90">
          {category}
        </p>
        <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight mb-6">
          {title}
        </h3>
        
        {/* Hover Explore Button */}
        <div className="mt-2 transform translate-y-4 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
          <div className="bg-[#FDE096] text-[#111111] text-[10px] font-bold uppercase tracking-[0.1em] px-6 py-2.5 rounded-full shadow-lg">
            Explore
          </div>
        </div>
      </div>

      {/* Subtle Gradient Overlay */}
      <div className="absolute inset-0 bg-black/10 transition-opacity duration-300 group-hover:bg-black/20" />
    </a>
  );
};

const CategoryGrid: React.FC = () => {
  const categories = [
    {
      category: "WINTER ESSENTIAL",
      title: "Live-In Pants",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2385_0e5f3527-aee2-4cc8-8f05-2c61666b0f20-11.jpg",
      link: "/collections/live-in-hoodies-copy"
    },
    {
      category: "TOPWEAR",
      title: "Box Fit Tees",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2405_257caa55-6dc3-49ba-bcb1-8ed055af2ee8-12.jpg",
      link: "/collections/cropped-solids"
    },
    {
      category: "BOTTOMWEAR",
      title: "Lounge Pants",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2244-13.jpg",
      link: "/collections/lounge-pants"
    },
    {
      category: "TOPWEAR",
      title: "Slim Fit Tees",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2277-14.jpg",
      link: "/collections/core-tees"
    }
  ];

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-5 lg:px-10">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-[28px] md:text-[40px] font-bold uppercase tracking-tight leading-tight text-[#111111]">
            EXPLORE EVERYDAY ESSENTIALS
          </h2>
          <p className="text-[14px] md:text-[16px] text-[#666666] mt-3 font-medium">
            Pieces you'll reach for every morning
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((item, index) => (
            <CategoryItem 
              key={index}
              category={item.category}
              title={item.title}
              image={item.image}
              link={item.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;