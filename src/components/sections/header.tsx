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
  
  // Check if we're on the home page (hero page)
  const isHomePage = pathname === "/";
  // Force beige navbar on product pages
  const isProductPage = pathname?.startsWith("/products");
  // On home page: transparent when at top, beige when scrolled
  // On other pages: always beige
  const shouldShowDarkNav = isHomePage ? isScrolled : true;
  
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
    // On home page, handle scroll to show/hide navbar
    // On other pages, always show beige navbar
    if (!isHomePage) {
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
  }, [isHomePage]);

  const blackLogo = "/1.png";
  const whiteLogo = "/2.png";

  const navLinks = [
    { 
      name: "Drop 1", 
      href: "/collections/drop-1",
      dropdown: ["New Arrivals", "Featured Items", "Best Sellers", "Limited Edition"]
    },
    { 
      name: "Bundles", 
      href: "/collections/bundles",
      dropdown: ["Winter Bundles", "Summer Bundles", "Complete Sets", "Special Offers"]
    },
    { 
      name: "About", 
      href: "/pages/about"
    },
    { 
      name: "Contact", 
      href: "/pages/contact"
    },
    { 
      name: "Blog", 
      href: "/blog"
    },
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
            ? "bg-white py-3 shadow-sm border-gray-100" 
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
                    "flex items-center gap-1.5 text-[15px] font-[400] transition-all duration-300 relative",
                    shouldShowDarkNav ? "text-black" : "text-white",
                    "hover:opacity-80 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-current after:transition-all after:duration-300 hover:after:w-full"
                  )}
                >
                  {link.name}
                  {link.dropdown && (
                    <ChevronDown 
                      size={14} 
                      strokeWidth={1.5} 
                      className="transition-transform duration-300 group-hover:rotate-180" 
                    />
                  )}
                </Link>
                
                {/* Enhanced Dropdown with Hover Effects */}
                {link.dropdown && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 hidden group-hover:block z-50 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <div className="bg-white border border-gray-200 shadow-2xl min-w-[220px] py-3 rounded-md overflow-hidden">
                      {link.dropdown.map((item, index) => (
                        <Link
                          key={item}
                          href={link.href}
                          className="block px-6 py-2.5 text-[13px] text-black hover:bg-black hover:text-white transition-all duration-200 relative"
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
              className={cn(
                "transition-all duration-300 relative group/icon", 
                shouldShowDarkNav ? "text-black hover:text-gray-600" : "text-white hover:opacity-70",
                "hover:scale-110 active:scale-95"
              )}
              aria-label="Wishlist"
            >
              <Heart 
                size={20} 
                strokeWidth={1.5} 
                className="transition-all duration-300 group-hover/icon:fill-current"
              />
              {wishlistItemCount > 0 && (
                <span className={cn(
                  "absolute -top-1 -right-2 text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center transition-all duration-300 group-hover/icon:scale-110",
                  shouldShowDarkNav ? "bg-black text-white" : "bg-white text-black"
                )}>
                  {wishlistItemCount > 9 ? "9+" : wishlistItemCount}
                </span>
              )}
            </Link>
            
            {/* Account Icon */}
            <Link 
              href="/account"
              className={cn(
                "transition-all duration-300 group/icon", 
                shouldShowDarkNav ? "text-black hover:text-gray-600" : "text-white hover:opacity-70",
                "hover:scale-110 active:scale-95"
              )}
              aria-label="Account"
            >
              <User 
                size={20} 
                strokeWidth={1.5}
                className="transition-all duration-300"
              />
            </Link>
            
            {/* Cart Icon */}
            <Link 
              href="/cart"
              className={cn(
                "transition-all duration-300 relative group/icon", 
                shouldShowDarkNav ? "text-black hover:text-gray-600" : "text-white hover:opacity-70",
                "hover:scale-110 active:scale-95"
              )}
              aria-label="Cart"
            >
              <ShoppingBag 
                size={20} 
                strokeWidth={1.5}
                className="transition-all duration-300"
              />
              {cartItemCount > 0 && (
              <span className={cn(
                "absolute -top-1 -right-2 text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center transition-all duration-300 group-hover/icon:scale-110 group-hover/icon:animate-pulse",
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
              className="bg-white h-full w-[85%] max-w-sm shadow-xl overflow-y-auto"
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
