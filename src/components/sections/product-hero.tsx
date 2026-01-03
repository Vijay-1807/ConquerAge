"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Heart, ChevronDown, X, ChevronRight, Star, Truck, CreditCard } from 'lucide-react';
import { Product } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

const colorVariants = [
  { name: 'Caprice', img: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/2e68df56-8db2-4d64-98fa-5e310d52a944-vahro-in/assets/images/Vahro-Ai-Edited-Mockup-2-3.jpg' },
  { name: 'Rose', img: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/2e68df56-8db2-4d64-98fa-5e310d52a944-vahro-in/assets/images/I2-The-Rose-Linen-Stripes-Shirt_1_800x-28.jpg' },
  { name: 'Riviera', img: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/2e68df56-8db2-4d64-98fa-5e310d52a944-vahro-in/assets/images/I16-The-Riviera-Linen-Stripes-Shirt-Casual-Shirts_-27.jpg' },
  { name: 'Navy', img: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/2e68df56-8db2-4d64-98fa-5e310d52a944-vahro-in/assets/images/I12_95b6c789-63fe-4568-9fb2-98732581719d_800x-26.jpg' },
  { name: 'Cream', img: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/2e68df56-8db2-4d64-98fa-5e310d52a944-vahro-in/assets/images/I1-The-Amalfi-Linen-Casual-Stripes-Shirt1_800x-25.jpg' },
  { name: 'Peach', img: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/2e68df56-8db2-4d64-98fa-5e310d52a944-vahro-in/assets/images/Vahro-Ai-Edited-Mockup-2_800x-24.jpg' },
  { name: 'Sand', img: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/2e68df56-8db2-4d64-98fa-5e310d52a944-vahro-in/assets/images/I17TheCapriceLinenStripesShirt_5_1d55a3b8-4e52-446-8.jpg' },
  { name: 'Olive', img: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/2e68df56-8db2-4d64-98fa-5e310d52a944-vahro-in/assets/images/I17TheCapriceLinenStripesShirt_6_ca5acf52-32f9-4f3-7.jpg' },
];

const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

const sizeChartData = {
  inches: [
    { size: 'S', chest: 38, garment: 41, length: 28, shoulder: 17, sleeves: 25 },
    { size: 'M', chest: 40, garment: 43, length: 29, shoulder: 17.75, sleeves: 25.5 },
    { size: 'L', chest: 42, garment: 45, length: 29.5, shoulder: 18.5, sleeves: 26 },
    { size: 'XL', chest: 44, garment: 47, length: 30.5, shoulder: 19.25, sleeves: 26.5 },
    { size: 'XXL', chest: 46, garment: 50, length: 31, shoulder: 20, sleeves: 27 },
  ],
  cm: [
    { size: 'S', chest: 97, garment: 104, length: 71, shoulder: 43, sleeves: 63 },
    { size: 'M', chest: 101, garment: 109, length: 74, shoulder: 45, sleeves: 65 },
    { size: 'L', chest: 107, garment: 114, length: 75, shoulder: 47, sleeves: 66 },
    { size: 'XL', chest: 44, garment: 119, length: 77, shoulder: 49, sleeves: 67 },
    { size: 'XXL', chest: 46, garment: 127, length: 79, shoulder: 51, sleeves: 68 },
  ]
};

const exploreStyleContent = {
  title: 'Explore Style',
  sections: [
    {
      label: 'Collar Type:',
      title: 'Semi Cutaway Collar',
      description: 'Inspired by European tailoring, the semi-cutaway strikes the perfect balance, with a refined spread that frames the face, offering just enough sharpness for formal dressing while staying effortlessly versatile for smart-casual looks.',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/2e68df56-8db2-4d64-98fa-5e310d52a944-vahro-in/assets/images/Semi_cut_away_collar-20.png'
    },
    {
      label: 'Placket Type:',
      title: 'French Placket',
      description: 'A French placket keeps things clean and refined, no visible stitching, no extra panels, just a sleek fold-over front that brings understated elegance to any shirt.',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/2e68df56-8db2-4d64-98fa-5e310d52a944-vahro-in/assets/images/French_placket-21.png'
    },
    {
      label: 'Cuff Type:',
      title: 'Chisel Cuff',
      description: 'A cuff with a sharp, angled cut at the corners to get that classy V look at the edge. This creates a cleaner, more tailored look, perfect for wearing under blazers or jackets where regular cuffs might bunch up.',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/2e68df56-8db2-4d64-98fa-5e310d52a944-vahro-in/assets/images/Chizzled_Cuff-22.png'
    }
  ]
};

const exploreFabricContent = {
  title: 'Explore Fabric',
  image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/2e68df56-8db2-4d64-98fa-5e310d52a944-vahro-in/assets/images/Rectangle_8-16.png',
  fabricName: 'Linen Rich Blend - Plain Weave',
  description: 'A naturally airy blend that brings together the breathability of linen with the softness of cotton. Stronger, smoother, and easier to wear than regular linen, built for everyday ease.',
  whyWePickedIt: "Standard linen often wrinkles too fast and feels rough. This blend fixes that. It's 3x softer, wrinkles less, and has double the structure, so you stay sharp without sacrificing comfort.",
  benefits: [
    'Breathable, All-Day Ease',
    'Durable & Built To Last',
    'Sustainably Sourced',
    'Softer Than Standard Linen',
    'Wrinkles Less Than Standard Linen'
  ],
  bestFor: 'Everyday elegance, easy layering, dressed-up casuals, and timeless wardrobe staples.'
};

const exploreFitContent = {
  title: 'Explore Fit',
  image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/2e68df56-8db2-4d64-98fa-5e310d52a944-vahro-in/assets/images/Semi_cut_away_collar-20.png',
  fitName: 'Classic Fit',
  description: 'A timeless cut with room to breathe. Falls naturally without clinging, made for movement, layering, and all-day ease.',
  whyWeChoseIt: "The classic fit is versatile and universally flattering. It lets the fabric speak for itself, whether crisp cotton, airy linen, or soft flannel. It's elegance without effort. Easy to pair with any pant or outerwear.",
  bestFor: 'All body types, especially for those who value comfort, ease, and a relaxed yet put-together silhouette.',
  movement: [
    'Easy Across The Chest And Shoulders',
    'Straight Cut Through The Body',
    'Layers Seamlessly Under Outerwear Or Over Tees'
  ]
};

interface SidePanelProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title: string;
}

function SidePanel({ isOpen, onClose, children, title }: SidePanelProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex flex-col md:flex-row">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative w-full md:max-w-[480px] bg-white h-full md:h-full mt-20 md:mt-0 rounded-t-[20px] md:rounded-t-none overflow-hidden flex flex-col animate-in slide-in-from-bottom md:slide-in-from-left duration-300">
        <div className="sticky top-0 bg-white z-10 flex items-center justify-between px-6 py-5 border-b border-border">
          <h2 className="text-[15px] font-medium">{title}</h2>
          <button onClick={onClose} className="p-1 hover:opacity-70">
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 no-scrollbar pb-20">
          {children}
        </div>
      </div>
    </div>
  );
}

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function SizeGuideModal({ isOpen, onClose }: SizeGuideModalProps) {
  const [unit, setUnit] = useState<'inches' | 'cm'>('inches');

  if (!isOpen) return null;

  const data = unit === 'inches' ? sizeChartData.inches : sizeChartData.cm;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white w-full max-w-[700px] max-h-[90vh] overflow-y-auto rounded-lg scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
        <div className="sticky top-0 bg-white z-10 flex items-center justify-between px-6 md:px-8 py-4 md:py-6 border-b border-border">
          <h2 className="text-[18px] md:text-[22px] font-medium">Size Guide</h2>
          <button onClick={onClose} className="p-1 hover:opacity-70">
            <X size={22} />
          </button>
        </div>
        <div className="p-6 md:p-8">
          <h3 className="text-[16px] font-medium mb-2">Fit Tips</h3>
          <p className="text-[14px] text-[#737373] mb-6">
            We have crafted a detailed size guide to help you find your perfect fit. Just pick the size you usually wear, and let Vahro do the rest.
          </p>

          <div className="flex justify-end mb-4">
            <div className="inline-flex border border-border rounded-md overflow-hidden">
              <button
                onClick={() => setUnit('inches')}
                className={`px-4 py-2 text-[13px] font-medium transition-colors ${unit === 'inches' ? 'bg-[#05261F] text-white' : 'bg-white text-black'}`}
              >
                In
              </button>
              <button
                onClick={() => setUnit('cm')}
                className={`px-4 py-2 text-[13px] font-medium transition-colors ${unit === 'cm' ? 'bg-[#05261F] text-white' : 'bg-white text-black'}`}
              >
                Cm
              </button>
            </div>
          </div>

          <div className="overflow-x-auto -mx-6 px-6 no-scrollbar">
            <table className="w-full border-collapse min-w-[500px]">
              <thead>
                <tr className="bg-[#05261F] text-white">
                  <th colSpan={6} className="py-3 text-[14px] font-medium tracking-wide rounded-t-lg">CLASSIC FIT</th>
                </tr>
                <tr className="bg-white border-b border-border">
                  <th className="py-3 px-3 text-[12px] font-medium text-left uppercase">Size</th>
                  <th className="py-3 px-3 text-[12px] font-medium text-center uppercase whitespace-nowrap px-6">To Fit Your Chest Size</th>
                  <th className="py-3 px-3 text-[12px] font-medium text-center uppercase whitespace-nowrap px-6">Garment Chest</th>
                  <th className="py-3 px-3 text-[12px] font-medium text-center uppercase">Length</th>
                  <th className="py-3 px-3 text-[12px] font-medium text-center uppercase">Shoulder</th>
                  <th className="py-3 px-3 text-[12px] font-medium text-center uppercase">Sleeves</th>
                </tr>
              </thead>
              <tbody>
                {data.map((row, i) => (
                  <tr key={row.size} className={i % 2 === 0 ? 'bg-white' : 'bg-[#fafafa]'}>
                    <td className="py-3 px-3 text-[14px] font-medium">{row.size}</td>
                    <td className="py-3 px-3 text-[14px] text-center">{row.chest}</td>
                    <td className="py-3 px-3 text-[14px] text-center">{row.garment}</td>
                    <td className="py-3 px-3 text-[14px] text-center">{row.length}</td>
                    <td className="py-3 px-3 text-[14px] text-center">{row.shoulder}</td>
                    <td className="py-3 px-3 text-[14px] text-center">{row.sleeves}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProductHeroProps {
  product?: Product;
}

export default function ProductHero({ product }: ProductHeroProps) {
  const router = useRouter();
  const { addToCart, items } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  
  // Use product images, filter out any invalid/empty images
  // Limit to 5 images maximum (keep duplicates as user wants 5 of same image)
  const productImages = (product?.images || [])
    .filter(img => img && img.trim() !== '')
    .slice(0, 5); // Limit to 5 images

  const defaultSizes = ['X-Small', 'Small', 'Medium', 'Large', 'X-Large'];
  const sizes = product?.sizes || defaultSizes;
  const defaultColor = product?.colors?.[0]?.id || 'default';
  
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || 'Small');
  const [selectedColor, setSelectedColor] = useState(defaultColor);
  const [activePanel, setActivePanel] = useState<'style' | 'fabric' | 'fit' | null>(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const inWishlist = product ? isInWishlist(product.id) : false;
  
  // Check if product with selected color and size is in cart
  const isInCart = product ? items.some(item => {
    const itemId = `${product.id}-${selectedColor}-${selectedSize}`;
    return item.id === itemId;
  }) : false;

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, selectedColor, selectedSize, 1);
  };

  const handleBuyNow = () => {
    if (!product) return;
    addToCart(product, selectedColor, selectedSize, 1);
    router.push('/cart');
  };

  const handleWishlistToggle = () => {
    if (!product) return;
    toggleWishlist(product);
  };

  const toggleAccordion = (name: string) => {
    setOpenAccordion(openAccordion === name ? null : name);
  };

  return (
    <>
      <section className="bg-white w-full pt-[80px] pb-20">
        <div className="flex flex-col lg:flex-row">
          {/* Left: Image Gallery */}
          <div className="relative w-full lg:w-[55%]">
            {/* Explore Buttons - Floating on Desktop, Side-by-side on Mobile */}
            <div className="hidden lg:flex absolute top-8 left-6 z-20 flex-col gap-3">
                {[
                  { type: 'style' as const, label: 'Explore Style', icon: <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /> },
                  { type: 'fabric' as const, label: 'Explore Fabric', icon: <><rect x="3" y="3" width="18" height="18" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="3" y1="15" x2="21" y2="15" /><line x1="9" y1="3" x2="9" y2="21" /><line x1="15" y1="3" x2="15" y2="21" /></> },
                  { type: 'fit' as const, label: 'Explore Fit', icon: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></> }
                ].map((btn) => (
                  <button
                    key={btn.type}
                    onClick={() => setActivePanel(btn.type)}
                  className="bg-white/95 backdrop-blur-sm border border-border px-5 py-4 flex flex-col items-center gap-2 hover:bg-white transition-colors shadow-sm"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    {btn.icon}
                  </svg>
                  <span className="text-[11px] font-medium text-[#05261F] underline">{btn.label}</span>
                </button>
              ))}
            </div>

            {/* Image Gallery - Horizontal Scroll on Mobile, Vertical Scroll on Desktop */}
            <div className="flex lg:flex-col gap-0 overflow-x-auto lg:overflow-y-scroll lg:max-h-[calc(100vh-100px)] snap-x snap-mandatory no-scrollbar lg:scrollbar-thin lg:scrollbar-thumb-gray-300 lg:scrollbar-track-transparent lg:pr-2">
              {productImages.length > 0 ? productImages.map((img, index) => (
                <div key={index} className="relative w-full flex-shrink-0 lg:w-full aspect-[4/5] overflow-hidden snap-center">
                  <Image
                    src={img}
                    alt={`Product Image ${index + 1}`}
                    fill
                    className="object-cover"
                    priority={index === 0}
                    sizes="(max-width: 1024px) 100vw, 55vw"
                  />
                </div>
              )) : (
                <div className="relative w-full aspect-[4/5] bg-gray-100 flex items-center justify-center">
                  <p className="text-gray-400">No images available</p>
                </div>
              )}
            </div>

            {/* Mobile Explore Buttons - Below Images */}
            <div className="lg:hidden flex gap-2 p-4 bg-white border-b border-border">
                {[
                  { type: 'style' as const, label: 'Explore Style', icon: <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /> },
                  { type: 'fabric' as const, label: 'Explore Fabric', icon: <><rect x="3" y="3" width="18" height="18" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="3" y1="15" x2="21" y2="15" /><line x1="9" y1="3" x2="9" y2="21" /><line x1="15" y1="3" x2="15" y2="21" /></> },
                  { type: 'fit' as const, label: 'Explore Fit', icon: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></> }
                ].map((btn) => (
                  <button
                    key={btn.type}
                    onClick={() => setActivePanel(btn.type)}
                  className="flex-1 bg-white border border-border rounded-lg p-3 flex flex-col items-center gap-1.5 shadow-sm"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    {btn.icon}
                  </svg>
                  <span className="text-[10px] font-medium text-[#05261F] underline whitespace-nowrap">{btn.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info - Sticky */}
          <div className="w-full lg:w-[45%] lg:sticky lg:top-[80px] lg:self-start">
            <div className="px-6 md:px-8 lg:px-12 py-8 md:py-10">
              {/* Title & Wishlist */}
              <div className="flex justify-between items-start mb-2">
                <h1 className="text-[24px] md:text-[28px] lg:text-[32px] font-medium leading-[1.2] text-black pr-4">
                  {product?.name || 'The Caprice Linen Stripes Shirt'}
                </h1>
                <button 
                  onClick={handleWishlistToggle}
                  className="p-2 hover:opacity-70 transition-opacity flex-shrink-0"
                  aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
                >
                  <Heart 
                    size={22} 
                    strokeWidth={1.5}
                    className={inWishlist ? "fill-red-500 text-red-500" : "text-black"}
                  />
                </button>
              </div>

              {/* Ratings */}
              {product?.reviews && (
                <div className="flex items-center gap-1 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={16} 
                        className={i < Math.floor(product.reviews.rating) ? 'fill-black text-black' : 'fill-gray-300 text-gray-300'} 
                      />
                    ))}
                  </div>
                  <span className="text-[13px] text-[#737373] underline underline-offset-4">
                    {product.reviews.count} reviews
                  </span>
                </div>
              )}

              {/* Category */}
              <p className="text-[13px] text-[#737373] mb-6">Casual Shirts</p>

              {/* Price */}
              <p className="text-[22px] md:text-[24px] font-medium text-black mb-2">{product?.price || '₹2,599.00'}</p>
              <p className="text-[13px] text-[#737373] mb-8">Tax included.</p>

              {/* Color Selection */}
              {product?.colors && product.colors.length > 0 && (
                <div className="mb-8">
                  <p className="text-[14px] text-black mb-4">
                    Colour — <span className="text-[#737373]">{product.colors.find(c => c.id === selectedColor)?.name || product.colors[0].name}</span>
                  </p>
                  <div className="flex gap-3">
                    {product.colors.map((color) => (
                      <button
                        key={color.id}
                        onClick={() => setSelectedColor(color.id)}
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
              )}

              {/* Size Selector */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-medium uppercase tracking-wider">Size</span>
                  <button 
                    onClick={() => setIsSizeGuideOpen(true)}
                    className="text-[13px] text-[#05261F] underline hover:opacity-70 transition-opacity"
                  >
                    Size Chart
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-full border text-xs font-medium uppercase tracking-wider transition-all ${
                        selectedSize === size
                          ? 'bg-black border-black text-white' 
                          : 'border-gray-300 hover:border-black'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Model Info */}
              <p className="text-[14px] text-black mb-8">Model is a 6&apos;0&quot; wearing a size M</p>

              {/* Fit Selection */}
              {product?.fit && (
                <div className="mb-8">
                  <p className="text-[14px] text-black mb-4">Fit</p>
                  <div className="px-4 py-2 rounded-full border border-black bg-black text-white text-xs font-medium uppercase tracking-wider inline-block">
                    {product.fit}
                  </div>
                </div>
              )}

              {/* Stock & Features */}
              {product?.features && product.features.length > 0 && (
                <div className="space-y-4 mb-8 text-sm">
                  {product.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      {feature.includes('stock') && <div className="w-2 h-2 rounded-full bg-green-500" />}
                      {feature.includes('shipping') && <Truck size={18} className="text-gray-600" />}
                      {feature.includes('delivery') && <CreditCard size={18} className="text-gray-600" />}
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 mb-10">
                {isInCart ? (
                  <Link
                    href="/cart"
                    className="w-full py-4 px-8 rounded-full border border-black text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300 text-center"
                  >
                    View Bag
                  </Link>
                ) : (
                  <button 
                    onClick={handleAddToCart}
                    className="w-full py-4 px-8 rounded-full border border-black text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300"
                  >
                    Add to Cart
                  </button>
                )}
                <button 
                  onClick={handleBuyNow}
                  className="w-full py-4 px-8 rounded-full bg-black text-white text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-all duration-300"
                >
                  Buy It Now
                </button>
              </div>

              {/* Accordions */}
              <div className="border-t border-border">
                {/* Delivery & Returns */}
                <div className="border-b border-border">
                  <button 
                    onClick={() => toggleAccordion('delivery')}
                    className="w-full flex items-center justify-between py-5 hover:opacity-70 transition-opacity"
                  >
                    <span className="text-[14px] font-medium">Delivery & Returns</span>
                    <ChevronDown size={18} className={`transition-transform duration-300 ${openAccordion === 'delivery' ? 'rotate-180' : ''}`} />
                  </button>
                  {openAccordion === 'delivery' && (
                    <div className="pb-6 animate-in fade-in slide-in-from-top-2 duration-300">
                      <div className="text-[14px] text-[#737373] space-y-4">
                        <p>We offer free standard shipping on all orders over ₹2000. For orders under ₹2000, a flat shipping fee of ₹100 applies.</p>
                        <p>Orders are typically processed within 1-2 business days and delivered within 3-5 business days across India.</p>
                        <p>We accept returns within 15 days of delivery. Items must be in their original condition with all tags intact.</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Materials And Care */}
                <div className="border-b border-border">
                  <button 
                    onClick={() => toggleAccordion('materials')}
                    className="w-full flex items-center justify-between py-5 hover:opacity-70 transition-opacity"
                  >
                    <span className="text-[14px] font-medium">Materials And Care</span>
                    <ChevronDown size={18} className={`transition-transform duration-300 ${openAccordion === 'materials' ? 'rotate-180' : ''}`} />
                  </button>
                  {openAccordion === 'materials' && (
                    <div className="pb-6 animate-in fade-in slide-in-from-top-2 duration-300">
                      <div className="text-[14px] text-[#737373] space-y-4">
                        <div>
                          <p className="font-semibold text-black mb-1">Material:</p>
                          <p>Premium Linen-Cotton Blend (55% Linen, 45% Cotton)</p>
                        </div>
                        <div>
                          <p className="font-semibold text-black mb-1">Care Instructions:</p>
                          <ul className="list-disc pl-5 space-y-1">
                            <li>Machine wash cold with like colors</li>
                            <li>Do not bleach</li>
                            <li>Tumble dry low or hang dry</li>
                            <li>Warm iron if needed</li>
                            <li>Dry cleanable</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Style Panel */}
      <SidePanel isOpen={activePanel === 'style'} onClose={() => setActivePanel(null)} title={exploreStyleContent.title}>
        <div className="space-y-10">
          {exploreStyleContent.sections.map((section, i) => (
            <div key={i}>
              <p className="text-[14px] font-semibold mb-1 text-black">
                {section.label} <span className="font-normal text-[#4a4a4a]">{section.title}</span>
              </p>
              <p className="text-[14px] text-[#737373] leading-relaxed mb-6">{section.description}</p>
              <div className="relative w-full aspect-square bg-[#f8f8f8] rounded-xl overflow-hidden border border-border">
                <Image src={section.image} alt={section.title} fill className="object-contain p-4" />
              </div>
            </div>
          ))}
        </div>
      </SidePanel>

      {/* Explore Fabric Panel */}
      <SidePanel isOpen={activePanel === 'fabric'} onClose={() => setActivePanel(null)} title={exploreFabricContent.title}>
        <div className="space-y-8">
          <div className="relative w-full aspect-[4/3] bg-[#f8f8f8] rounded-xl overflow-hidden border border-border">
            <Image src={exploreFabricContent.image} alt="Fabric" fill className="object-cover" />
          </div>
          <div>
            <h3 className="text-[18px] font-semibold text-black mb-2">{exploreFabricContent.fabricName}</h3>
            <p className="text-[14px] text-[#737373] leading-relaxed">{exploreFabricContent.description}</p>
          </div>
          <div>
            <h4 className="text-[15px] font-semibold text-black mb-2">Why We Picked It:</h4>
            <p className="text-[14px] text-[#737373] leading-relaxed mb-6">{exploreFabricContent.whyWePickedIt}</p>
            <ul className="space-y-4">
              {exploreFabricContent.benefits.map((b, i) => (
                <li key={i} className="flex items-center gap-3 text-[14px] text-[#4a4a4a]">
                  <div className="w-8 h-8 rounded-full bg-[#f8f8f8] border border-border flex items-center justify-center flex-shrink-0">
                    <span className="w-1.5 h-1.5 bg-[#05261F] rounded-full" />
                  </div>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[15px] font-semibold text-black mb-2">Best For:</h4>
            <p className="text-[14px] text-[#737373] leading-relaxed">{exploreFabricContent.bestFor}</p>
          </div>
        </div>
      </SidePanel>

      {/* Explore Fit Panel */}
      <SidePanel isOpen={activePanel === 'fit'} onClose={() => setActivePanel(null)} title={exploreFitContent.title}>
        <div className="space-y-8">
          <div className="relative w-full aspect-[3/4] bg-[#f8f8f8] rounded-xl overflow-hidden border border-border">
            <Image src={exploreFitContent.image} alt="Fit" fill className="object-contain p-8" />
          </div>
          <div>
            <h3 className="text-[18px] font-semibold text-black mb-2">{exploreFitContent.fitName}</h3>
            <p className="text-[14px] text-[#737373] leading-relaxed">{exploreFitContent.description}</p>
          </div>
          <div>
            <h4 className="text-[15px] font-semibold text-black mb-2">Why We Chose It</h4>
            <p className="text-[14px] text-[#737373] leading-relaxed">{exploreFitContent.whyWeChoseIt}</p>
          </div>
          <div>
            <h4 className="text-[15px] font-semibold text-black mb-2">Best For</h4>
            <p className="text-[14px] text-[#737373] leading-relaxed">{exploreFitContent.bestFor}</p>
          </div>
          <div>
            <h4 className="text-[15px] font-semibold text-black mb-2">Movement & Comfort</h4>
            <ul className="space-y-3">
              {exploreFitContent.movement.map((m, i) => (
                <li key={i} className="flex items-start gap-3 text-[14px] text-[#737373]">
                  <ChevronRight size={16} className="text-[#05261F] mt-0.5 flex-shrink-0" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SidePanel>

      {/* Size Guide Modal */}
      <SizeGuideModal isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} />
    </>
  );
}
