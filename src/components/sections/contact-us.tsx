"use client";

import React from 'react';

/**
 * ContactUs Section
 * 
 * Replicates the minimalist contact form section with specific typography, 
 * button styles, and input attributes based on the provided design system 
 * and computed styles.
 */

const ContactUs: React.FC = () => {
  return (
    <section className="bg-white py-[100px] px-5 sm:px-10 lg:px-0">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-[60px]">
          <h2 className="text-[32px] md:text-[48px] font-semibold tracking-[-0.02em] uppercase leading-[1.1] font-display text-[#111111]">
            Contact Us
          </h2>
        </div>

        {/* Contact Form */}
        <div className="max-w-[800px] mx-auto">
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            {/* Grid for Name and Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
              <div className="relative">
                <label 
                  htmlFor="contact-name" 
                  className="block text-[12px] uppercase tracking-[0.1em] text-[#666666] mb-1 font-body"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  className="w-full bg-transparent border-none border-b border-[#eeeeee] py-3 outline-none focus:border-[#4a392e] transition-colors duration-300 text-[14px] font-body text-[#111111]"
                  autoComplete="name"
                />
              </div>

              <div className="relative">
                <label 
                  htmlFor="contact-email" 
                  className="block text-[12px] uppercase tracking-[0.1em] text-[#666666] mb-1 font-body"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  className="w-full bg-transparent border-none border-b border-[#eeeeee] py-3 outline-none focus:border-[#4a392e] transition-colors duration-300 text-[14px] font-body text-[#111111]"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* Phone Number Field */}
            <div className="relative">
              <label 
                htmlFor="contact-phone" 
                className="block text-[12px] uppercase tracking-[0.1em] text-[#666666] mb-1 font-body"
              >
                Phone number
              </label>
              <input
                type="tel"
                id="contact-phone"
                name="phone"
                className="w-full bg-transparent border-none border-b border-[#eeeeee] py-3 outline-none focus:border-[#4a392e] transition-colors duration-300 text-[14px] font-body text-[#111111]"
                autoComplete="tel"
              />
            </div>

            {/* Message Field */}
            <div className="relative pt-4">
              <label 
                htmlFor="contact-message" 
                className="block text-[12px] uppercase tracking-[0.1em] text-[#666666] mb-1 font-body"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                className="w-full bg-transparent border-none border-b border-[#eeeeee] py-3 outline-none focus:border-[#4a392e] transition-colors duration-300 text-[14px] font-body text-[#111111] resize-none"
              ></textarea>
            </div>

            {/* Form Footer */}
            <div className="pt-6">
              <button
                type="submit"
                className="bg-[#f5f5f5] text-[#666666] px-[32px] py-[12px] rounded-[50px] text-[12px] font-semibold uppercase tracking-[0.1em] transition-all hover:bg-[#4a392e] hover:text-white cursor-pointer"
              >
                Send
              </button>
              
              <p className="mt-8 text-[11px] text-[#666666] font-body opacity-60">
                This site is protected by hCaptcha and the hCaptcha Privacy Policy and Terms of Service apply.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;