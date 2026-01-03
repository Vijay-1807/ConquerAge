"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { products } from '@/lib/products';

/**
 * WinterEssentialsCarousel Component
 * 
 * Clones the "WINTER ESSENTIALS" product carousel section.
 * Features:
 * - Left-aligned section heading with slider controls on the right.
 * - Product grid with name, price, and "Shop now" buttons.
 * - Pixel-perfect alignment and typography based on computed styles and design system.
 * - Full cart and wishlist functionality.
 */

export default function WinterEssentialsCarousel() {
  const { addToCart, items } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  
  // Filter out products with "pant" in the name (case-insensitive) and only show product-1 to product-8
  const displayProducts = products.filter(product => {
    const isPant = product.name.toLowerCase().includes('pant');
    const isValidProduct = product.id.startsWith('product-') && 
                          ['1', '2', '3', '4', '5', '6', '7', '8'].includes(product.id.split('-')[1]);
    return !isPant && isValidProduct;
  }).slice(0, 8);

  const handleAddToCart = (e: React.MouseEvent, product: typeof products[0]) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultColor = product.colors[0]?.id || "default";
    const defaultSize = product.sizes[0] || "Medium";
    addToCart(product, defaultColor, defaultSize, 1);
  };

  const isProductInCart = (product: typeof products[0]) => {
    const defaultColor = product.colors[0]?.id || "default";
    const defaultSize = product.sizes[0] || "Medium";
    const itemId = `${product.id}-${defaultColor}-${defaultSize}`;
    return items.some(item => item.id === itemId);
  };

  const handleWishlistToggle = (e: React.MouseEvent, product: typeof products[0]) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <>
      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    <section className="bg-white py-[80px]">
      <div className="container px-[20px] max-w-[1440px] mx-auto">
        {/* Header Section */}
          <div className="text-center mb-[40px]">
            <h2 
              className="text-[28px] md:text-[36px] lg:text-[42px] font-semibold uppercase tracking-[0.02em] leading-[1.2] mb-3 md:mb-4"
              style={{
                fontFamily: 'var(--font-display), Inter, sans-serif',
                letterSpacing: '-0.02em',
              }}
            >
              New Drop Release
          </h2>
            <p className="text-[#666666] text-[14px] md:text-[16px] leading-[1.6] max-w-[600px] mx-auto">
              Discover our latest collection of essential pieces
            </p>
        </div>

        {/* Product Carousel Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 lg:gap-7">
            {displayProducts.map((product, index) => {
              const inWishlist = isInWishlist(product.id);
              const productImage = product.images[0] || product.colors[0]?.image || '/hero-images/img1.png';
              
              return (
                <div 
                  key={product.id} 
                  className="group flex flex-col h-full opacity-0 relative"
                  style={{
                    animation: `fadeInUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.05}s forwards`,
                  }}
                >
                  {/* Wishlist Button */}
                  <button
                    onClick={(e) => handleWishlistToggle(e, product)}
                    className="absolute top-3 right-3 z-20 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:bg-white transition-all duration-300 hover:scale-110 opacity-0 group-hover:opacity-100"
                    aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
                  >
                    <Heart 
                      size={18} 
                      className={inWishlist ? "fill-red-500 text-red-500" : "text-gray-700"} 
                    />
                  </button>

                  {/* Product Image */}
                  <Link href={`/products/${product.id}`}>
                    <div className="relative aspect-[4/5] overflow-hidden mb-4 bg-gray-100 rounded-sm cursor-pointer">
                      <Image
                        src={productImage}
                        alt={product.name}
                        fill
                        className="object-cover transition-all duration-700 ease-out group-hover:scale-110"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                      {/* Overlay on hover */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500 ease-out"></div>
                    </div>
                  </Link>

                  {/* Product Info - Fixed height to ensure consistency */}
                  <div className="flex flex-col mb-6 min-h-[60px] flex-grow">
                    <Link href={`/products/${product.id}`}>
                      <h3 className="text-[14px] font-semibold uppercase tracking-[0.05em] leading-[1.4] mb-2 text-black group-hover:text-black/80 transition-colors duration-300 cursor-pointer">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-[14px] text-[#666666] leading-[1.6] font-medium">
                      {product.price}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 z-10 relative">
                    {isProductInCart(product) ? (
                      <Link
                        href="/cart"
                        className="flex-1 py-3 px-4 rounded-full bg-black text-white text-[12px] font-semibold uppercase tracking-[0.1em] text-center transition-all duration-300 ease-out hover:bg-[#333333] hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                      >
                        <ShoppingBag size={14} />
                        View Bag
                      </Link>
                    ) : (
                      <button
                        onClick={(e) => handleAddToCart(e, product)}
                        className="flex-1 py-3 px-4 rounded-full bg-black text-white text-[12px] font-semibold uppercase tracking-[0.1em] text-center transition-all duration-300 ease-out hover:bg-[#333333] hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                      >
                        <ShoppingBag size={14} />
                        Add to Cart
                      </button>
                    )}
                    <Link
                      href={`/products/${product.id}`}
                      className="py-3 px-6 rounded-full border border-black text-black text-[12px] font-semibold uppercase tracking-[0.1em] text-center transition-all duration-300 ease-out hover:bg-black hover:text-white hover:scale-[1.02] active:scale-[0.98]"
                    >
                      View
                    </Link>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </section>
    </>
  );
}