import React from 'react';
import Image from 'next/image';

/**
 * WorkdayEssentials Section
 * 
 * Featured "WORKDAY ESSENTIALS" section featuring the Half Zip Polo collection
 * in a 4-column product grid with 'Sale' badges and clean minimalist typography.
 */

interface Product {
  id: string;
  title: string;
  price: string;
  originalPrice?: string;
  imageUrl: string;
  isSale: boolean;
}

const PRODUCTS: Product[] = [
  {
    id: 'polo-black',
    title: 'Heavy Relaxed Half Zip Polo — Black',
    price: '₹ 990.00',
    originalPrice: '₹ 1,490.00',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2556-23.jpg',
    isSale: true,
  },
  {
    id: 'polo-brown',
    title: 'Heavy Relaxed Half Zip Polo — Brown',
    price: '₹ 1,490.00',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2554-24.jpg',
    isSale: false,
  },
  {
    id: 'polo-light-khaki',
    title: 'Heavy Relaxed Half Zip Polo — Light Khaki',
    price: '₹ 1,490.00',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2628_8799f775-7731-4e45-87d1-5f7aa269ede3-25.jpg',
    isSale: false,
  },
  {
    id: 'polo-off-white',
    title: 'Heavy Relaxed Half Zip Polo — Off White',
    price: '₹ 1,490.00',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2632-26.jpg',
    isSale: false,
  },
];

const WorkdayEssentials: React.FC = () => {
  return (
    <section className="bg-white py-[60px] md:py-[100px]">
      <div className="container mx-auto px-5 max-w-[1400px]">
        {/* Section Header */}
        <div className="text-center mb-12 flex flex-col items-center">
          <h2 className="text-[#eeeeee] text-[32px] md:text-[48px] font-semibold tracking-[-0.02em] font-display uppercase leading-[1.1]">
            Workday Essentials
          </h2>
          <p className="text-[#666666] text-[14px] md:text-[16px] mt-2 font-display">
            Elevated Polos
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-10 md:gap-y-16">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              {/* Image Container */}
              <div className="relative aspect-[3/4] overflow-hidden bg-[#f5f5f5] mb-4">
                {product.isSale && (
                  <span className="absolute top-3 left-3 z-10 bg-[#FFB38E] text-[#111111] text-[10px] font-bold px-3 py-1 uppercase tracking-wider">
                    Sale
                  </span>
                )}
                <div className="w-full h-full transition-transform duration-700 ease-in-out group-hover:scale-105">
                  <Image
                    src={product.imageUrl}
                    alt={product.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
              </div>

              {/* Product Info */}
              <div className="text-center px-2">
                <h3 className="text-[#666666] text-[12px] md:text-[13px] font-normal leading-[1.4] mb-1 font-display">
                  {product.title}
                </h3>
                <div className="flex items-center justify-center gap-2">
                  {product.originalPrice && (
                    <span className="text-[#666666] text-[12px] md:text-[14px] line-through font-display">
                      {product.originalPrice}
                    </span>
                  )}
                  <span className={`text-[12px] md:text-[14px] font-display ${product.isSale ? 'text-[#FFB38E]' : 'text-[#111111]'}`}>
                    {product.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkdayEssentials;