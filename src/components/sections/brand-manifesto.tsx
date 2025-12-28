import React from 'react';

const BrandManifesto = () => {
  return (
    <section 
      className="w-full"
      style={{
        backgroundColor: '#4a392e', // Desi Brown from high level design
        paddingTop: '80px',
        paddingBottom: '80px',
      }}
    >
      <div className="container mx-auto px-5 text-center">
        {/* Main Headline */}
        <h2 
          className="font-condensed"
          style={{
            color: '#ffffff',
            fontSize: 'clamp(32px, 5vw, 48px)',
            fontWeight: 600,
            textTransform: 'uppercase',
            lineHeight: '1.1',
            letterSpacing: '-0.02em',
            marginBottom: '16px',
            fontFamily: 'Inter, sans-serif'
          }}
        >
          You don’t need louder clothes.
        </h2>
        
        {/* Sub-headline / Supporting Typography */}
        <p 
          style={{
            color: '#ffffff',
            fontSize: '16px',
            fontWeight: 400,
            lineHeight: '1.6',
            opacity: 0.9,
            fontFamily: 'Inter, sans-serif'
          }}
        >
          You need clothes that fit your life.
        </p>
      </div>
    </section>
  );
};

export default BrandManifesto;