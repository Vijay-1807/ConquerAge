"use client";

import React, { useState, use } from 'react';
import Image from 'next/image';
import { Star, Truck, CreditCard, ChevronLeft, ChevronRight } from 'lucide-react';
import AnnouncementBar from "@/components/sections/announcement-bar";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { getProductById } from "@/lib/products";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const product = getProductById(resolvedParams.id);
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[1]?.id || product.colors[0].id);
  const [selectedSize, setSelectedSize] = useState('X-Small');

  return (
    <main className="min-h-screen bg-white">
      <AnnouncementBar />
      <Header />

      <div className="container max-w-[1440px] mx-auto px-4 py-8 md:py-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
          
          {/* Left: Image Gallery */}
          <div className="flex flex-col-reverse md:flex-row gap-4 lg:w-3/5">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto no-scrollbar md:w-24">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`relative aspect-square w-20 md:w-full border-2 transition-all ${
                    selectedImage === img ? 'border-black' : 'border-transparent'
                  }`}
                >
                  <Image src={img} alt={`Thumbnail ${idx}`} fill className="object-cover" />
                </button>
              ))}
            </div>
            
            {/* Main Image */}
            <div className="relative aspect-[4/5] flex-1 bg-gray-50 overflow-hidden">
              <Image 
                src={selectedImage} 
                alt={product.name} 
                fill 
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Right: Product Details */}
          <div className="flex flex-col lg:w-2/5">
            <h1 className="text-2xl md:text-3xl font-semibold uppercase tracking-tight mb-2">
              {product.name}
            </h1>

            {/* Ratings */}
            <div className="flex items-center gap-1 mb-6">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className="fill-[#F7CD8B] text-[#F7CD8B]" />
                ))}
              </div>
              <span className="text-sm text-gray-600 underline underline-offset-4">
                {product.reviews.count} reviews
              </span>
            </div>

            {/* Price */}
            <div className="mb-8">
              <span className="text-xl font-medium">{product.price}</span>
              <p className="text-sm text-gray-500 mt-1">Tax included.</p>
            </div>

            {/* Color Selection */}
            <div className="mb-8">
              <p className="text-sm font-medium mb-4 uppercase tracking-wider">
                Colour — {product.colors.find(c => c.id === selectedColor)?.name}
              </p>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => {
                      setSelectedColor(color.id);
                      if (color.image) setSelectedImage(color.image);
                    }}
                    className={`w-10 h-10 rounded-full border-2 p-0.5 transition-all ${
                      selectedColor === color.id ? 'border-black' : 'border-gray-200'
                    }`}
                  >
                    <div 
                      className="w-full h-full rounded-full" 
                      style={{ backgroundColor: color.color }}
                      title={color.name}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <p className="text-sm font-medium uppercase tracking-wider">Size</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-full border text-xs font-medium uppercase tracking-wider transition-all ${
                      selectedSize === size 
                        ? 'bg-[#8B5E3C] border-[#8B5E3C] text-white' 
                        : 'border-gray-300 hover:border-black'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Fit Selection */}
            <div className="mb-10">
              <p className="text-sm font-medium mb-4 uppercase tracking-wider">Fit</p>
              <div className="px-4 py-2 rounded-full border border-[#8B5E3C] bg-[#8B5E3C] text-white text-xs font-medium uppercase tracking-wider inline-block">
                {product.fit}
              </div>
            </div>

            {/* Stock & Features */}
            <div className="space-y-4 mb-10 text-sm">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span>In stock, ready to ship</span>
              </div>
              <div className="flex items-center gap-3">
                <Truck size={18} className="text-gray-600" />
                <span>Free shipping on all orders</span>
              </div>
              <div className="flex items-center gap-3">
                <CreditCard size={18} className="text-gray-600" />
                <span>Cash on delivery available</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
              <button className="w-full py-4 px-8 rounded-full border border-black text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300">
                Add to Cart
              </button>
              <button className="w-full py-4 px-8 rounded-full bg-[#3D2B1F] text-white text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-all duration-300">
                Buy It Now
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
