import React from 'react';
import { Tag, Truck, RotateCcw } from 'lucide-react';

/**
 * TrustBadges Section
 * 
 * A three-column feature section with orange icons and descriptive subtext.
 * Replicates the "Value Props" section from Desi Minimals.
 */
const TrustBadges: React.FC = () => {
  const trustItems = [
    {
      icon: <Tag className="w-8 h-8 md:w-10 md:h-10 text-[#FF8A65]" strokeWidth={1.5} />,
      title: 'Get 10% Off',
      description: 'Avail 10% Off on your first purchase. Code - GIVEME10',
    },
    {
      icon: <Truck className="w-8 h-8 md:w-10 md:h-10 text-[#FF8A65]" strokeWidth={1.5} />,
      title: 'Free Shipping',
      description: 'Free shipping on all orders. We ship within 48 hours.',
    },
    {
      icon: <RotateCcw className="w-8 h-8 md:w-10 md:h-10 text-[#FF8A65]" strokeWidth={1.5} />,
      title: 'Easy Exchanges & Returns*',
      description: 'Not satisfied with the product? Return within 14 days of delivery. (Read More)',
    }
  ];

  return (
    <section className="bg-white py-16 md:py-20 lg:py-24 border-b border-[#e8e8e8]">
      <div className="container px-5 mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-16 items-start">
          {trustItems.map((item, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center space-y-4 md:space-y-6"
            >
              {/* Icon Container using Lucide icons as high-quality line-art alternatives */}
              <div className="flex items-center justify-center p-2">
                {item.icon}
              </div>
              
              <div className="space-y-2 md:space-y-3">
                {/* Title */}
                <h3 className="font-display text-[14px] md:text-[15px] font-bold uppercase tracking-[0.05em] text-black">
                  {item.title}
                </h3>
                
                {/* Description */}
                <p className="font-body text-[13px] md:text-[14px] leading-[1.6] text-[#666666] max-w-[280px] mx-auto">
                  {item.description.includes('GIVEME10') ? (
                    <>
                      Avail 10% Off on your first purchase. 
                      <br className="hidden md:block" />
                      Code - <span className="font-bold text-black tracking-wider">GIVEME10</span>
                    </>
                  ) : item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;