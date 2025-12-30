"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, User, ShoppingBag, ChevronDown, X, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const { getTotalItems } = useCart();
  const { items: wishlistItems } = useWishlist();
  
  // Force dark navbar on product pages
  const isProductPage = pathname?.startsWith("/products");
  const shouldShowDarkNav = isScrolled || isProductPage;
  
  const cartItemCount = getTotalItems();
  const wishlistItemCount = wishlistItems.length;

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    // On product pages, always show dark navbar
    if (isProductPage) {
      setIsScrolled(true);
      return;
    }

    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isProductPage]);

  const blackLogo = "/1.png";
  const whiteLogo = "/2.png";

  const navLinks = [
    { 
      name: "Everyday Winter", 
      href: "/pages/everyday-winter",
      dropdown: ["Winter Essentials", "Hoodies", "Sweatshirts", "Jackets"]
    },
    { 
      name: "Topwear", 
      href: "/collections/t-shirts",
      dropdown: ["Relaxed Fit T-shirts", "Box Fit T-shirts", "Slim Fit T-shirts", "Polos", "Hoodies/Sweatshirts", "Jackets"]
    },
    { 
      name: "Bottomwear", 
      href: "/collections/bottomwear",
      dropdown: ["Live-In Pants", "Lounge Pants", "Relaxed Chinos", "Trousers"]
    },
    { 
      name: "Accessories", 
      href: "#",
      dropdown: ["Caps", "Bags & Wallets"]
    },
    { name: "Exclusive Bundles", href: "/pages/exclusive-bundles-2" },
  ];

  return (
    <div className="fixed top-0 left-0 w-full z-50">
      {/* Announcement Bar */}
      <div className="h-[35px] flex items-center bg-black text-white overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(12)].map((_, i) => (
            <span key={i} className="text-[11px] font-[500] uppercase tracking-[0.1em] px-10">
              The Year-End Reset | Flat 15% Off on all orders | Just add to cart! | Limited time only.
            </span>
          ))}
        </div>
      </div>

      {/* Main Navigation */}
      <header
        className={cn(
          "transition-all duration-400 ease-out border-b border-transparent",
          shouldShowDarkNav 
            ? "bg-[#e6e0d8] py-3 shadow-sm border-gray-100" 
            : "bg-transparent py-5"
        )}
      >
        <div className="container mx-auto px-5 lg:px-10 flex items-center justify-between">
          {/* Logo Section */}
          <div className="flex-1 lg:flex-none">
            <Link href="/" className="block relative h-[25px] w-[140px] md:h-[35px] md:w-[150px]">
              <Image
                src={shouldShowDarkNav ? blackLogo : whiteLogo}
                alt="Desi Minimals"
                fill
                sizes="(max-width: 768px) 140px, 150px"
                className="object-contain transition-opacity duration-300"
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
              <div key={link.name} className="group relative">
                <Link
                  href={link.href}
                  className={cn(
                    "flex items-center gap-1 text-[15px] font-[400] transition-colors duration-300",
                    shouldShowDarkNav ? "text-black" : "text-white",
                    "hover:opacity-70"
                  )}
                >
                  {link.name}
                  {link.dropdown && <ChevronDown size={14} strokeWidth={1.5} />}
                </Link>
                
                {/* Simple Dropdown (Mockup Implementation) */}
                {link.dropdown && (
                  <div className="absolute top-full left-0 pt-4 hidden group-hover:block z-50">
                    <div className="bg-[#e6e0d8] border border-gray-100 shadow-xl min-w-[200px] py-4 rounded-sm">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item}
                          href={link.href}
                          className="block px-6 py-2 text-[13px] text-black hover:bg-gray-50 transition-colors"
                        >
                          {item}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Icon Utilities */}
          <div className="flex items-center gap-5 md:gap-6 flex-1 lg:flex-none justify-end">
            {/* Wishlist Icon */}
            <Link 
              href="/wishlist"
              className={cn("transition-colors relative", shouldShowDarkNav ? "text-black hover:text-gray-600" : "text-white hover:opacity-70")}
              aria-label="Wishlist"
            >
              <Heart size={20} strokeWidth={1.5} />
              {wishlistItemCount > 0 && (
                <span className={cn(
                  "absolute -top-1 -right-2 text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center",
                  shouldShowDarkNav ? "bg-black text-white" : "bg-white text-black"
                )}>
                  {wishlistItemCount > 9 ? "9+" : wishlistItemCount}
                </span>
              )}
            </Link>
            
            {/* Account Icon */}
            <Link 
              href="/account"
              className={cn("transition-colors", shouldShowDarkNav ? "text-black hover:text-gray-600" : "text-white hover:opacity-70")}
              aria-label="Account"
            >
              <User size={20} strokeWidth={1.5} />
            </Link>
            
            {/* Cart Icon */}
            <Link 
              href="/cart"
              className={cn("transition-colors relative", shouldShowDarkNav ? "text-black hover:text-gray-600" : "text-white hover:opacity-70")}
              aria-label="Cart"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {cartItemCount > 0 && (
              <span className={cn(
                "absolute -top-1 -right-2 text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center",
                  shouldShowDarkNav ? "bg-black text-white" : "bg-white text-black"
              )}>
                  {cartItemCount > 9 ? "9+" : cartItemCount}
              </span>
              )}
            </Link>
            
            {/* Mobile Menu Icon */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 -mr-2"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X size={24} className={shouldShowDarkNav ? "text-black" : "text-white"} />
              ) : (
                <Menu size={24} className={shouldShowDarkNav ? "text-black" : "text-white"} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div 
            className="lg:hidden fixed inset-0 top-[35px] z-40 bg-black/50 transition-opacity duration-300"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <div 
              className="bg-[#e6e0d8] h-full w-[85%] max-w-sm shadow-xl overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col">
                {/* Mobile Navigation Links */}
                <nav className="flex flex-col py-4">
                  {navLinks.map((link) => (
                    <div key={link.name} className="border-b border-gray-100">
                      <div className="flex items-center justify-between">
                        <Link
                          href={link.href}
                          className="flex-1 px-5 py-4 text-[15px] font-[400] text-black hover:bg-gray-50 transition-colors"
                          onClick={() => !link.dropdown && setIsMobileMenuOpen(false)}
                        >
                          {link.name}
                        </Link>
                        {link.dropdown && (
                          <button
                            onClick={() => setOpenDropdown(openDropdown === link.name ? null : link.name)}
                            className="px-5 py-4 text-gray-600 hover:text-black transition-colors"
                            aria-label="Toggle dropdown"
                          >
                            <ChevronDown 
                              size={18} 
                              className={cn(
                                "transition-transform duration-200",
                                openDropdown === link.name && "rotate-180"
                              )} 
                            />
                          </button>
                        )}
                      </div>
                      
                      {/* Mobile Dropdown */}
                      {link.dropdown && openDropdown === link.name && (
                        <div className="bg-gray-50">
                          {link.dropdown.map((item) => (
                            <Link
                              key={item}
                              href={link.href}
                              className="block px-8 py-3 text-[14px] text-gray-700 hover:bg-gray-100 hover:text-black transition-colors"
                              onClick={() => setIsMobileMenuOpen(false)}
                            >
                              {item}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </nav>

                {/* Mobile Account Section */}
                <div className="border-t border-gray-200 mt-4 pt-4 px-5">
                  <div className="space-y-3">
                    <Link
                      href="/account"
                      className="flex items-center gap-3 px-4 py-3 text-[15px] font-[400] text-black hover:bg-gray-50 rounded-lg transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <User size={20} />
                      <span>Account</span>
                    </Link>
                    <Link
                      href="/wishlist"
                      className="flex items-center gap-3 px-4 py-3 text-[15px] font-[400] text-black hover:bg-gray-50 rounded-lg transition-colors relative"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Heart size={20} />
                      <span>Wishlist</span>
                      {wishlistItemCount > 0 && (
                        <span className="ml-auto bg-black text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center">
                          {wishlistItemCount > 9 ? "9+" : wishlistItemCount}
                        </span>
                      )}
                    </Link>
                    <Link
                      href="/cart"
                      className="flex items-center gap-3 px-4 py-3 text-[15px] font-[400] text-black hover:bg-gray-50 rounded-lg transition-colors relative"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <ShoppingBag size={20} />
                      <span>Shopping Cart</span>
                      {cartItemCount > 0 && (
                        <span className="ml-auto bg-black text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center">
                          {cartItemCount > 9 ? "9+" : cartItemCount}
                        </span>
                      )}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </div>
  );
};

export default Header;
