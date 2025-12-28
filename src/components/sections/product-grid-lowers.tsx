import React from 'react';

/**
 * ExploreLowers Section
 * Displays a clean 4-column text-heavy product list with names and prices.
 */
const ExploreLowers = () => {
  const products = [
    {
      name: "Lightweight Lounge Pants — Black",
      price: "₹ 1,490.00",
      sale: false
    },
    {
      name: "Lightweight Lounge Pants — Dark Brown",
      price: "₹ 1,490.00",
      sale: false
    },
    {
      name: "Classic Relaxed Chinos — Muted Green",
      price: "₹ 2,100.00",
      sale: false
    },
    {
      name: "Classic Relaxed Chinos — Black",
      price: "₹ 2,100.00",
      sale: false
    },
    {
      name: "Lightweight Lounge Pants — Navy Blue",
      price: "₹ 1,490.00",
      sale: false
    },
    {
      name: "Classic Relaxed Chinos — Navy Blue",
      price: "₹ 2,100.00",
      sale: false
    },
    {
      name: "Lightweight Lounge Pants — Dark Grey",
      price: "₹ 1,490.00",
      sale: false
    },
    {
      name: "Classic Relaxed Chinos — Brick Brown",
      price: "₹ 1,790.00",
      originalPrice: "₹ 2,100.00",
      sale: true
    }
  ];

  return (
    <section className="py-[80px] bg-white text-center">
      <div className="container px-5 mx-auto max-w-[1440px]">
        {/* Header Section */}
        <div className="mb-12">
          <h2 className="text-[48px] font-bold uppercase tracking-[-0.02em] leading-tight text-[#1A1A1A] mb-2 font-display">
            Explore Lowers
          </h2>
          <p className="text-[18px] text-[#707070] font-normal tracking-tight">
            Designed for your lifestyle.
          </p>
        </div>

        {/* Product Grid - 4 Columns Desktop, 2 Columns Tablet, 1 Column Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-5 text-center mb-16">
          {products.map((product, index) => (
            <div key={index} className="flex flex-col items-center">
              <a 
                href="#" 
                className="group block"
              >
                <h3 className="text-[14px] font-semibold uppercase text-[#1A1A1A] mb-2 leading-[1.4] transition-opacity group-hover:opacity-70 font-display min-h-[40px]">
                  {product.name}
                </h3>
                <div className="text-[14px] text-[#707070] font-normal font-display">
                  {product.sale ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="line-through opacity-50">{product.originalPrice}</span>
                      <span className="text-[#F48F5E]">{product.price}</span>
                    </span>
                  ) : (
                    <span>{product.price}</span>
                  )}
                </div>
              </a>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="flex justify-center">
          <a
            href="/collections/bottomwear"
            className="inline-block bg-[#4A382D] text-white py-[12px] px-[48px] rounded-[100px] text-[12px] font-semibold uppercase tracking-[0.1em] transition-all hover:bg-[#5e4739] hover:scale-[1.02]"
          >
            View All
          </a>
        </div>
      </div>
    </section>
  );
};

export default ExploreLowers;