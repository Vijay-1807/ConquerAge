import React from 'react';
import Image from 'next/image';

const LifestyleGrid = () => {
  const steps = [
    {
      title: 'For real people.',
      description: 'Made to be lived in, not shown off.',
    },
    {
      title: 'For real moments.',
      description: 'From commutes to late nights.',
    },
    {
      title: 'For real days.',
      description: 'Clothes that keep up with life.',
    },
  ];

  return (
    <section className="bg-white py-[80px] md:py-[100px] border-b border-[#e8e8e8]">
      <div className="container max-w-[1440px] px-5 sm:px-10 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-12 md:gap-x-10 text-center">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center justify-center space-y-3"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <h3 
                className="text-[#cccccc] text-[20px] md:text-[24px] lg:text-[28px] font-medium tracking-tight leading-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {step.title}
              </h3>
              <p 
                className="text-[#cccccc] text-[13px] md:text-[14px] font-normal leading-relaxed"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LifestyleGrid;