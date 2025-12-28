import React from 'react';
import Image from 'next/image';

const WorkdayEssentialsCarousel = () => {
  // Product data based on visual content and descriptions
  const products = [
    {
      id: 1,
      name: "Heavy Relaxed Half Zip Polo — Black",
      originalPrice: "1,490.00",
      salePrice: "990.00",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2664-19.jpg",
      onSale: true,
    },
    {
      id: 2,
      name: "Heavy Relaxed Half Zip Polo — Brown",
      originalPrice: "1,490.00",
      salePrice: null,
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2651-20.jpg",
      onSale: false,
    },
    {
      id: 3,
      name: "Heavy Relaxed Half Zip Polo — Light Khaki",
      originalPrice: "1,490.00",
      salePrice: null,
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2664-19.jpg", // Fallback to provided assets
      onSale: false,
    },
    {
      id: 4,
      name: "Heavy Relaxed Half Zip Polo — Off White",
      originalPrice: "1,490.00",
      salePrice: null,
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2651-20.jpg", // Fallback to provided assets
      onSale: false,
    },
  ];

  return (
    <section className="py-[80px] bg-white">
      <div className="container mx-auto px-[20px] max-w-[1440px]">
        {/* Section Header */}
        <div className="text-center mb-[40px]">
          <h2 className="text-[48px] font-bold uppercase tracking-[-0.02em] leading-tight text-[#1A1A1A] mb-[8px]">
            Workday Essentials
          </h2>
          <p className="text-[18px] text-[#707070] font-normal lowercase tracking-normal">
            Elevated Polos
          </p>
        </div>

        {/* Product Grid / Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[20px] mb-[60px]">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative overflow-hidden aspect-[4/5] bg-[#F7F7F7]">
                {/* Sale Badge */}
                {product.onSale && (
                  <div className="absolute top-[15px] left-[15px] z-10 bg-[#F48F5E] text-white text-[11px] font-semibold uppercase px-[10px] py-[4px]">
                    Sale
                  </div>
                )}
                
                {/* Product Image */}
                <div className="w-full h-full product-card-hover">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              </div>

              {/* Product Info */}
              <div className="mt-[20px] text-center">
                <h3 className="text-[14px] font-semibold uppercase tracking-tight text-[#1A1A1A] line-clamp-2 min-h-[40px] px-4">
                  {product.name}
                </h3>
                <div className="mt-2 text-[14px] font-normal text-[#1A1A1A]">
                  {product.salePrice ? (
                    <div className="flex items-center justify-center gap-2">
                      <span className="line-through text-[#707070]">₹ {product.originalPrice}</span>
                      <span className="text-[#F48F5E]">₹ {product.salePrice}</span>
                    </div>
                  ) : (
                    <span>₹ {product.originalPrice}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="flex justify-center">
          <a
            href="/collections/polos-1"
            className="inline-block border border-[#4A382D] text-[#4A382D] hover:bg-[#4A382D] hover:text-white transition-colors duration-300 font-semibold text-[12px] uppercase tracking-[0.1em] px-[48px] py-[16px] rounded-full"
          >
            View All
          </a>
        </div>
      </div>
    </section>
  );
};

export default WorkdayEssentialsCarousel;