"use client";

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './Loader.css';

interface LoaderProps {
  onComplete?: () => void;
}

const Loader = ({ onComplete }: LoaderProps) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLParagraphElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const [counter, setCounter] = useState(0);
  const counterValueRef = useRef(0);

  useEffect(() => {
    // Fade in logo on mount
    if (logoRef.current) {
      gsap.from(logoRef.current, {
        opacity: 0,
        scale: 0.9,
        duration: 0.6,
        ease: 'power2.out',
      });
    }

    const updateCounter = () => {
      if (counterValueRef.current >= 100) {
        animateText();
        return;
      }

      counterValueRef.current += Math.floor(Math.random() * 10) + 1;
      counterValueRef.current = counterValueRef.current > 100 ? 100 : counterValueRef.current;
      setCounter(counterValueRef.current);

      // Update counter text in DOM
      if (counterRef.current) {
        const counterText = counterValueRef.current.toString() + '%';
        counterRef.current.innerHTML = counterText
          .split('')
          .map((char) => `<span>${char}</span>`)
          .join('');
      }

      const delay = Math.floor(Math.random() * 150) + 80;
      setTimeout(updateCounter, delay);
    };

    const animateText = () => {
      setTimeout(() => {
        // Fade out logo and counter together
        if (logoRef.current && counterRef.current) {
          gsap.to([logoRef.current, counterRef.current], {
            opacity: 0,
            ease: 'power3.inOut',
            duration: 0.8,
          });
        }

        // Then fade out overlay
        if (overlayRef.current) {
          gsap.to(overlayRef.current, {
            opacity: 0,
            ease: 'power3.inOut',
            duration: 0.8,
            delay: 0.5,
            onComplete: () => {
              // Add pointer-events: none to ensure the overlay doesn't block interaction
              if (overlayRef.current) {
                overlayRef.current.style.pointerEvents = 'none';
              }
              if (onComplete) {
                onComplete();
              }
            },
          });
        }
      }, 300);
    };

    // Initialize counter display
    if (counterRef.current) {
      counterRef.current.innerHTML = '0%'
        .split('')
        .map((char) => `<span>${char}</span>`)
        .join('');
      
      // Fade in counter
      gsap.from(counterRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.5,
        ease: 'power2.out',
        delay: 0.3,
      });
    }

    updateCounter();
  }, []);

  return (
    <div className="loader-overlay" ref={overlayRef}>
      <div className="loader-overlay-content">
        <div className="loader-logo-container" ref={logoRef}>
          <img src="/1.png" alt="Brand Logo" className="loader-brand-logo" />
        </div>
        <div className="loader-text">
          <div className="loader-counter">
            <p ref={counterRef}></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loader;

