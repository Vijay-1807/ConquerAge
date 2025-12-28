import React from 'react';

const AnnouncementBar = () => {
  const message = "The Year-End Reset | Flat 15% Off on all orders | Just add to cart! | Limited time only.";
  
  // We repeat the message multiple times to ensure a smooth, continuous loop
  const repeatCount = 10;
  const messages = Array(repeatCount).fill(message);

  return (
    <div 
      className="relative overflow-hidden whitespace-nowrap"
      style={{
        backgroundColor: '#4a392e', // Brand Desi Brown
        paddingTop: '10px',
        paddingBottom: '10px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <div 
        className="flex animate-marquee hover:pause-animation"
        style={{
          width: 'max-content',
        }}
      >
        {messages.map((text, index) => (
          <span
            key={index}
            className="inline-block px-10 text-white font-body"
            style={{
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            {text}
          </span>
        ))}
        {/* Duplicate set for seamless looping */}
        {messages.map((text, index) => (
          <span
            key={`dup-${index}`}
            className="inline-block px-10 text-white font-body"
            style={{
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            {text}
          </span>
        ))}
      </div>

      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 60s linear infinite;
        }
        .hover\\:pause-animation:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default AnnouncementBar;