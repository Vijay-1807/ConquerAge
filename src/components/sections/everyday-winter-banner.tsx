import React, { useState, useEffect, useRef, useCallback } from 'react';
import './HeroCarousel.css';

const HeroCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showDetail, setShowDetail] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  
  // Auto-scroll interval ref
  const autoScrollIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const autoScrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const heroItems = [
    {
      id: 1,
      image: '/hero-images/img1.png',
      title: 'NEW DROP',
      topic: 'Latest Collection',
      description: 'Fresh styles that define modern fashion.',
      detailTitle: 'Latest Collection',
      detailDescription: 'Discover cutting-edge designs that blend comfort with contemporary style. Premium quality materials crafted for the fashion-forward.',
      specifications: [
        { label: 'Quality', value: 'Premium' },
        { label: 'Style', value: 'Modern' },
        { label: 'Fit', value: 'Perfect' },
        { label: 'Brand', value: 'ConquerAge' }
      ]
    },
    {
      id: 2,
      image: '/hero-images/img2.png',
      title: 'WINTER ESSENTIALS',
      topic: 'Cozy Collection',
      description: 'Stay warm, look cool.',
      detailTitle: 'Winter Essentials',
      detailDescription: 'Premium winter wear that combines warmth with style. From cozy knits to statement jackets.',
      specifications: [
        { label: 'Warmth', value: 'Ultra' },
        { label: 'Style', value: 'Trendy' },
        { label: 'Quality', value: 'Premium' },
        { label: 'Brand', value: 'ConquerAge' }
      ]
    },
    {
      id: 3,
      image: '/hero-images/img3.png',
      title: 'SUMMER VIBES',
      topic: 'Fresh & Light',
      description: 'Beat the heat in style.',
      detailTitle: 'Summer Collection',
      detailDescription: 'Lightweight fabrics and vibrant designs perfect for sunny days. Breathable, comfortable, and effortlessly stylish.',
      specifications: [
        { label: 'Fabric', value: 'Breathable' },
        { label: 'Style', value: 'Fresh' },
        { label: 'Comfort', value: 'Maximum' },
        { label: 'Brand', value: 'ConquerAge' }
      ]
    },
    {
      id: 4,
      image: '/hero-images/img4.png',
      title: 'ELEVATE YOUR STYLE',
      topic: 'Formal Collection',
      description: 'Make every moment count.',
      detailTitle: 'Formal Collection',
      detailDescription: 'Sophisticated pieces for business and special occasions. Timeless elegance meets modern design.',
      specifications: [
        { label: 'Elegance', value: 'Premium' },
        { label: 'Fit', value: 'Tailored' },
        { label: 'Quality', value: 'Luxury' },
        { label: 'Brand', value: 'ConquerAge' }
      ]
    },
    {
      id: 5,
      image: '/hero-images/img5.png',
      title: 'EVERYDAY COMFORT',
      topic: 'Casual Wear',
      description: 'Style meets comfort, always.',
      detailTitle: 'Casual Collection',
      detailDescription: 'Perfect for daily wear. Comfortable, versatile pieces that keep you looking great from morning to night.',
      specifications: [
        { label: 'Comfort', value: 'Ultimate' },
        { label: 'Versatility', value: 'High' },
        { label: 'Style', value: 'Relaxed' },
        { label: 'Brand', value: 'ConquerAge' }
      ]
    },
    {
      id: 6,
      image: '/hero-images/img6.png',
      title: 'NIGHT OUT',
      topic: 'Evening Collection',
      description: 'Stand out, shine bright.',
      detailTitle: 'Evening Collection',
      detailDescription: 'Make a statement with our glamorous evening wear. Designed to turn heads and create unforgettable moments.',
      specifications: [
        { label: 'Glamour', value: 'Maximum' },
        { label: 'Style', value: 'Bold' },
        { label: 'Impact', value: 'High' },
        { label: 'Brand', value: 'ConquerAge' }
      ]
    },
    {
      id: 7,
      image: '/hero-images/img7.png',
      title: 'WINTER ESSENTIALS',
      topic: 'Cozy Collection',
      description: 'Stay warm, look cool.',
      detailTitle: 'Winter Essentials',
      detailDescription: 'Premium winter wear that combines warmth with style. From cozy knits to statement jackets.',
      specifications: [
        { label: 'Warmth', value: 'Ultra' },
        { label: 'Style', value: 'Trendy' },
        { label: 'Quality', value: 'Premium' },
        { label: 'Brand', value: 'ConquerAge' }
      ]
    },
    {
      id: 8,
      image: '/hero-images/img8.png',
      title: 'WINTER ESSENTIALS',
      topic: 'Cozy Collection',
      description: 'Stay warm, look cool.',
      detailTitle: 'Winter Essentials',
      detailDescription: 'Premium winter wear that combines warmth with style. From cozy knits to statement jackets.',
      specifications: [
        { label: 'Warmth', value: 'Ultra' },
        { label: 'Style', value: 'Trendy' },
        { label: 'Quality', value: 'Premium' },
        { label: 'Brand', value: 'ConquerAge' }
      ]
    }
  ];

  const handleNext = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % heroItems.length);
    setTimeout(() => setIsAnimating(false), 2000);
  }, [isAnimating]);

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + heroItems.length) % heroItems.length);
    setTimeout(() => setIsAnimating(false), 2000);
  };

  const handleSeeMore = () => {
    setShowDetail(true);
  };

  const handleBack = () => {
    setShowDetail(false);
  };

  // Auto-scroll pause function
  const pauseAutoScroll = () => {
    if (autoScrollIntervalRef.current) {
      clearInterval(autoScrollIntervalRef.current);
      autoScrollIntervalRef.current = null;
    }
    if (autoScrollTimeoutRef.current) {
      clearTimeout(autoScrollTimeoutRef.current);
      autoScrollTimeoutRef.current = null;
    }
  };


  // Auto-scroll effect
  useEffect(() => {
    // Don't auto-scroll if in detail view or animating
    if (showDetail || isAnimating) {
      pauseAutoScroll();
      return;
    }

    // Clear any existing intervals/timeouts
    pauseAutoScroll();

    // Wait for animation to complete (2000ms) + display time (3000ms) = 5000ms total
    autoScrollTimeoutRef.current = setTimeout(() => {
      autoScrollIntervalRef.current = setInterval(() => {
        // Double-check conditions before auto-scrolling
        if (!isAnimating && !showDetail) {
          handleNext();
        }
      }, 5000); // 5 seconds between transitions (2s animation + 3s display)
    }, 2000); // Initial delay to wait for first animation to complete

    // Cleanup on unmount or when dependencies change
    return () => {
      pauseAutoScroll();
    };
  }, [currentIndex, showDetail, isAnimating, handleNext]);


  return (
    <div 
      className="hero-carousel"
    >
      <div className={`carousel ${showDetail ? 'showDetail' : ''}`}>
        <div className="list">
          {heroItems.map((item, index) => {
            const isActive = index === currentIndex;
            const isPrev = index === (currentIndex - 1 + heroItems.length) % heroItems.length;
            const isNext = index === (currentIndex + 1) % heroItems.length;
            const isNextNext = index === (currentIndex + 2) % heroItems.length;
            const isNextNextNext = index === (currentIndex + 3) % heroItems.length;

            return (
              <div
                key={item.id}
                className={`item ${isActive ? 'active' : ''} ${isPrev ? 'prev' : ''} ${isNext ? 'next' : ''} ${isNextNext ? 'next-next' : ''} ${isNextNextNext ? 'next-next-next' : ''}`}
          style={{ 
                  zIndex: isActive ? 10 : isNext ? 9 : isNextNext ? 8 : isNextNextNext ? 7 : 6
                }}
              >
                <img 
                  src={item.image} 
                  alt={item.topic}
                  style={{
                    opacity: isActive || isNext || isNextNext ? 1 : 0,
                    pointerEvents: isActive || isNext || isNextNext ? 'auto' : 'none'
                  }}
                />
                <div className="introduce">
                  <div className="title">{item.title}</div>
                  <div className="topic">{item.topic}</div>
                  <div className="des">{item.description}</div>
                  <button className="seeMore" onClick={handleSeeMore}>
                    VIEW MORE &#8599;
                  </button>
                </div>
                <div className="detail">
                  <div className="title">{item.detailTitle}</div>
                  <div className="des">{item.detailDescription}</div>
                  <div className="specifications">
                    {item.specifications.map((spec, specIndex) => (
                      <div key={specIndex}>
                        <p>{spec.label}</p>
                        <p>{spec.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="arrows">
          <button id="prev" onClick={handlePrev} disabled={isAnimating}>
            &lt;
          </button>
          <button id="next" onClick={handleNext} disabled={isAnimating}>
            &gt;
          </button>
          <button id="back" onClick={handleBack} className={showDetail ? 'show' : ''}>
            BACK &#8599;
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroCarousel;
