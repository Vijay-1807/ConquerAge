import React from 'react';
import Image from 'next/image';

const LowersCollection = () => {
  // Product data derived from the screenshots and content provided
  const lowers = [
    {
      id: 1,
      name: "Lightweight Lounge Pants — Black",
      price: "₹ 1,490.00",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2514-15.jpg",
    },
    {
      id: 2,
      name: "Lightweight Lounge Pants — Dark Brown",
      price: "₹ 1,490.00",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2534_c190e76a-fc88-4a8a-b83c-066bb695db43-16.jpg",
    },
    {
      id: 3,
      name: "Classic Relaxed Chinos — Muted Green",
      price: "₹ 2,100.00",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2374_443a75a9-3d43-4abf-bc5a-5aaa0087a194-17.jpg",
    },
    {
      id: 4,
      name: "Classic Relaxed Chinos — Black",
      price: "₹ 2,100.00",
      sale: true,
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2377-18.jpg",
    },
  ];

  const secondaryLowers = [
    {
      id: 5,
      name: "Lightweight Lounge Pants — Navy Blue",
      price: "₹ 1,490.00",
      image: lowers[0].image, // Reusing existing assets for layout consistency
    },
    {
      id: 6,
      name: "Classic Relaxed Chinos — Navy Blue",
      price: "₹ 2,100.00",
      image: lowers[2].image,
    },
    {
      id: 7,
      name: "Lightweight Lounge Pants — Dark Grey",
      price: "₹ 1,490.00",
      image: lowers[1].image,
    },
    {
      id: 8,
      name: "Classic Relaxed Chinos — Brick Brown",
      originalPrice: "₹ 2,100.00",
      price: "₹ 1,790.00",
      image: lowers[3].image,
    },
  ];

  return (
    <section className="bg-white py-[100px] border-t border-[#eeeeee]">
      <div className="container px-5 mx-auto max-w-[1400px]">
        {/* Header Section */}
        <div className="text-center mb-[60px]">
          <h2 className="text-[48px] font-semibold tracking-[-0.02em] leading-[1.1] uppercase mb-4 font-condensed">
            Explore Lowers
          </h2>
          <p className="text-[#666666] text-[16px] leading-[1.6]">
            Designed for your lifestyle.
          </p>
        </div>

        {/* Product Grid - Row 1 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-[20px] gap-y-[40px] mb-[40px]">
          {lowers.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-[#f7f7f7]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                {product.sale && (
                  <span className="absolute top-4 right-4 bg-[#FFB38E] text-[#111111] text-[10px] font-bold px-3 py-1 uppercase tracking-wider">
                    Sale
                  </span>
                )}
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-[14px] font-semibold uppercase tracking-[0.05em] leading-[1.4] mb-1">
                  {product.name}
                </h3>
                <p className="text-[14px] text-[#111111]">
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Product Grid - Row 2 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-[20px] gap-y-[40px] mb-[60px]">
          {secondaryLowers.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-[#f7f7f7]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-[14px] font-semibold uppercase tracking-[0.05em] leading-[1.4] mb-1">
                  {product.name}
                </h3>
                <div className="flex items-center justify-center md:justify-start gap-2">
                  {product.originalPrice && (
                    <span className="text-[14px] text-[#666666] line-through">
                      {product.originalPrice}
                    </span>
                  )}
                  <span className="text-[14px] text-[#111111]">
                    {product.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <div className="flex justify-center mt-12">
          <a
            href="/collections/bottomwear"
            className="btn-pill bg-[#4a392e] text-white hover:bg-[#5a4a3f] min-w-[180px]"
          >
            View All
          </a>
        </div>
      </div>
    </section>
  );
};

export default LowersCollection;