"use client";

import React from 'react';

const ContactForm: React.FC = () => {
  return (
    <section className="bg-white py-[80px] px-5 sm:px-10 lg:px-20">
      <div className="max-w-[1440px] mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-[48px] font-bold tracking-[-0.02em] font-display text-neutral-dark mb-4">
            CONTACT US
          </h2>
        </div>

        <div className="max-w-[800px] mx-auto">
          <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
              <div className="relative">
                <label 
                  htmlFor="name" 
                  className="block text-[#707070] text-[14px] font-body mb-1"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full bg-transparent border-t-0 border-x-0 border-b border-[#E5E5E5] py-3 outline-none focus:border-[#4A382D] transition-colors font-body text-[16px]"
                  placeholder=""
                />
              </div>
              <div className="relative">
                <label 
                  htmlFor="email" 
                  className="block text-[#707070] text-[14px] font-body mb-1"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full bg-transparent border-t-0 border-x-0 border-b border-[#E5E5E5] py-3 outline-none focus:border-[#4A382D] transition-colors font-body text-[16px]"
                  placeholder=""
                  required
                />
              </div>
            </div>

            <div className="relative">
              <label 
                htmlFor="phone" 
                className="block text-[#707070] text-[14px] font-body mb-1"
              >
                Phone number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                className="w-full bg-transparent border-t-0 border-x-0 border-b border-[#E5E5E5] py-3 outline-none focus:border-[#4A382D] transition-colors font-body text-[16px]"
                placeholder=""
              />
            </div>

            <div className="relative">
              <label 
                htmlFor="message" 
                className="block text-[#707070] text-[14px] font-body mb-1"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={1}
                className="w-full bg-transparent border-t-0 border-x-0 border-b border-[#E5E5E5] py-3 outline-none focus:border-[#4A382D] transition-colors font-body text-[16px] resize-none"
                placeholder=""
              ></textarea>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="bg-[#E5E5E5] text-[#1A1A1A] text-[12px] font-semibold tracking-[0.1em] uppercase px-12 py-3.5 rounded-full hover:bg-[#D5D5D5] transition-all duration-200 min-w-[140px]"
              >
                SEND
              </button>
            </div>
          </form>

          <div className="mt-12 text-[#707070] text-[11px] font-body leading-relaxed">
            This site is protected by hCaptcha and the hCaptcha{' '}
            <a href="#" className="underline hover:text-[#1A1A1A]">
              Privacy Policy
            </a>{' '}
            and{' '}
            <a href="#" className="underline hover:text-[#1A1A1A]">
              Terms of Service
            </a>{' '}
            apply.
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;