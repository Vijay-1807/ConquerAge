import React from 'react';
import Image from 'next/image';

interface Product {
  id: number;
  name: string;
  price: string;
  originalPrice?: string;
  image: string;
  tag?: string;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Lightweight Lounge Pants — Black',
    price: '₹ 1,490.00',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2514-15.jpg',
  },
  {
    id: 2,
    name: 'Lightweight Lounge Pants — Dark Brown',
    price: '₹ 1,490.00',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2534_c190e76a-fc88-4a8a-b83c-066bb695db43-16.jpg',
  },
  {
    id: 3,
    name: 'Classic Relaxed Chinos — Muted Green',
    price: '₹ 2,100.00',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2514-15.jpg',
  },
  {
    id: 4,
    name: 'Classic Relaxed Chinos — Black',
    price: '₹ 2,100.00',
    tag: 'Sale',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2534_c190e76a-fc88-4a8a-b83c-066bb695db43-16.jpg',
  },
  {
    id: 5,
    name: 'Lightweight Lounge Pants — Navy Blue',
    price: '₹ 1,490.00',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2514-15.jpg',
  },
  {
    id: 6,
    name: 'Classic Relaxed Chinos — Navy Blue',
    price: '₹ 2,100.00',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2534_c190e76a-fc88-4a8a-b83c-066bb695db43-16.jpg',
  },
  {
    id: 7,
    name: 'Lightweight Lounge Pants — Dark Grey',
    price: '₹ 1,490.00',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2514-15.jpg',
  },
  {
    id: 8,
    name: 'Classic Relaxed Chinos — Brick Brown',
    price: '₹ 1,790.00',
    originalPrice: '₹ 2,100.00',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2534_c190e76a-fc88-4a8a-b83c-066bb695db43-16.jpg',
  },
];

const LowersCollection = () => {
  return (
    <section className="bg-white py-[80px]">
      <div className="container px-[20px] mx-auto max-w-[1440px]">
          {/* Section Header */}
          <div className="text-center mb-[40px] md:mb-[60px]" data-aos="fade-up">
            <h2 className="text-[24px] md:text-[32px] font-semibold tracking-[0.02em] leading-[1.2] text-black uppercase mb-[8px]">
              Explore Lowers
            </h2>
            <p className="text-[14px] text-[#666666] font-medium tracking-[0.05em] uppercase">
              Designed for your lifestyle.
            </p>
          </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-[20px] gap-y-[40px]">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer" data-aos="fade-up">
              <div className="relative aspect-[3/4] overflow-hidden mb-[16px]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                {product.tag && (
                  <span className="absolute top-[12px] right-[12px] bg-[#f79476] text-white text-[10px] font-bold px-[8px] py-[2px] uppercase tracking-wider">
                    {product.tag}
                  </span>
                )}
              </div>
              <div className="text-center">
                <h3 className="text-[11px] font-medium tracking-[0.05em] text-[#000000] uppercase mb-[4px] leading-tight px-2">
                  {product.name}
                </h3>
                <div className="flex items-center justify-center gap-2">
                  <p className="text-[13px] text-[#666666]">
                    {product.price}
                  </p>
                  {product.originalPrice && (
                    <p className="text-[13px] text-[#666666] line-through opacity-50">
                      {product.originalPrice}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="flex justify-center mt-[60px]" data-aos="fade-up">
          <a
            href="/collections/bottomwear"
            className="inline-flex items-center justify-center bg-[#4a392f] text-white text-[11px] font-semibold tracking-[0.2em] uppercase px-[48px] py-[16px] rounded-full hover:bg-[#342821] transition-colors duration-400"
          >
            View All
          </a>
        </div>
      </div>
    </section>
  );
};

export default LowersCollection;