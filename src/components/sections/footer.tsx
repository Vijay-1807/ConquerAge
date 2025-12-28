import React from 'react';
import Image from 'next/image';
import { Instagram, Facebook, Linkedin, Youtube, Mail, Menu } from 'lucide-react';

/**
 * Footer Component
 * 
 * Features:
 * - "Made for real life." tagline section with brand brown background.
 * - "Join the family" newsletter signup strip with lighter tan background.
 * - Footer bottom with social icons, copyright, and policy links.
 * - Floating 'MENU' toggle button (fixed position).
 */

const Footer = () => {
  const socialIcons = [
    { icon: <Instagram size={18} />, label: 'Instagram', href: '#' },
    { icon: <Facebook size={18} />, label: 'Facebook', href: '#' },
    { icon: <span className="font-bold text-[14px]">X</span>, label: 'Twitter', href: '#' },
    { icon: <Linkedin size={18} />, label: 'LinkedIn', href: '#' },
    { icon: <Youtube size={18} />, label: 'YouTube', href: '#' },
  ];

  const footerLinksLeft = [
    { text: 'Search', href: '#' },
    { text: 'About Us', href: '#' },
    { text: 'Contact Us', href: '#' },
    { text: 'Shipping & Delivery', href: '#' },
    { text: 'Exchanges & Returns', href: '#' },
  ];

  const footerLinksRight = [
    { text: 'Privacy Policy', href: '#' },
    { text: 'Terms of Service', href: '#' },
    { text: 'Refund Policy', href: '#' },
  ];

  return (
    <footer className="w-full">
      {/* Brand Tagline Section */}
      <section className="bg-[#4A392E] text-white py-[80px] md:py-[100px]">
        <div className="container mx-auto px-5 text-center">
          <div className="flex flex-col items-center justify-center max-w-[800px] mx-auto">
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-4 text-white/60">
              Desi Minimals
            </h4>
            <h2 className="text-[40px] md:text-[60px] font-bold uppercase leading-none tracking-tighter mb-4">
              Made for real life.
            </h2>
            <p className="text-[14px] md:text-[16px] text-white/80 font-medium">
              Clothing for the everyday.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter Signup Section */}
      <section className="bg-[#a38e6e] py-[60px] md:py-[80px]">
        <div className="container mx-auto px-5">
          <div className="flex flex-col items-center max-w-[450px] mx-auto text-center">
            <h3 className="text-[18px] md:text-[20px] font-semibold text-white/90 mb-6 lowercase">
              Join the family
            </h3>
            <form className="w-full relative">
              <input
                type="email"
                placeholder="Email address"
                className="w-full bg-transparent border-b border-white/30 py-3 text-white placeholder:text-white/50 outline-none text-[14px] focus:border-white transition-colors"
                required
              />
              <button
                type="submit"
                className="absolute right-0 bottom-3 text-white/70 hover:text-white transition-colors"
                aria-label="Subscribe"
              >
                <Mail size={18} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Bottom Footer Section */}
      <section className="bg-white py-[60px] border-t border-[#eeeeee]">
        <div className="container mx-auto px-5">
          {/* Social Icons Strip */}
          <div className="flex justify-center items-center gap-4 mb-10">
            {socialIcons.map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-[#eeeeee] text-[#111111] hover:bg-[#111111] hover:text-white transition-all duration-300"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
            {/* Column 1: Info Links */}
            <div className="flex flex-col gap-2">
              {footerLinksLeft.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  className="text-[12px] text-[#666666] hover:text-[#111111] transition-colors"
                >
                  {link.text}
                </a>
              ))}
            </div>

            {/* Column 2: Copyright & Logo */}
            <div className="flex flex-col items-center justify-center">
              <div className="mb-4">
                <span className="font-bold text-[16px] tracking-tighter">dm.</span>
              </div>
              <p className="text-[11px] text-[#999999] uppercase tracking-widest">
                © 2024 Desi Minimals
              </p>
            </div>

            {/* Column 3: Policy Links */}
            <div className="flex flex-col gap-2 md:items-end">
              {footerLinksRight.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  className="text-[12px] text-[#666666] hover:text-[#111111] transition-colors"
                >
                  {link.text}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Floating Menu Button */}
      <button className="floating-menu-pill fixed bottom-[30px] left-1/2 -translate-x-1/2 bg-[#4A392E] text-white px-[28px] py-[14px] rounded-full shadow-2xl flex items-center gap-3 z-[100] transition-transform active:scale-95">
        <Menu size={16} />
        <span className="text-[12px] font-bold tracking-[0.15em]">MENU</span>
      </button>

      {/* Privacy Banner - Mockup version based on visual instruction */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[90%] max-w-[500px] bg-[#fff5ea] p-5 shadow-lg z-[101] border border-[#fde096]/30 hidden md:block">
        <h5 className="font-bold text-[14px] mb-2">We value your privacy</h5>
        <p className="text-[12px] text-[#555] mb-4">
          We use cookies and other technologies to personalize your experience, perform marketing, and collect analytics. Learn more in our <a href="#" className="underline">Privacy Policy.</a>
        </p>
        <div className="flex gap-2">
          <button className="flex-1 bg-transparent border border-[#eeeeee] py-2 text-[11px] font-bold uppercase">Manage preferences</button>
          <button className="flex-1 bg-[#fde096] py-2 text-[11px] font-bold uppercase">Accept</button>
          <button className="flex-1 bg-[#fde096] py-2 text-[11px] font-bold uppercase">Decline</button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;