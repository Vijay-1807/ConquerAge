"use client";

import React from "react";

const ContactForm: React.FC = () => {
  return (
    <section className="section-padding bg-white" id="ContactForm">
      <div className="container overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-[32px] font-semibold uppercase tracking-[0.02em] leading-[1.2] text-black">
              Contact Us
            </h2>
          </div>

          <div className="max-w-[700px] mx-auto px-5 md:px-0">
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
                <div className="relative">
                  <input
                    type="text"
                    id="ContactFormName"
                    name="contact[name]"
                    placeholder=" "
                    className="peer w-full bg-transparent border-0 border-b border-[#E8E8E8] py-3 text-[14px] outline-none transition-colors duration-400 focus:border-[#4a392f]"
                  />
                  <label
                    htmlFor="ContactFormName"
                    className="absolute left-0 top-3 text-[14px] text-[#666666] transition-all duration-400 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:font-semibold peer-focus:tracking-widest peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:uppercase"
                  >
                    Name
                  </label>
                </div>

                <div className="relative">
                  <input
                    type="email"
                    id="ContactFormEmail"
                    name="contact[email]"
                    placeholder=" "
                    className="peer w-full bg-transparent border-0 border-b border-[#E8E8E8] py-3 text-[14px] outline-none transition-colors duration-400 focus:border-[#4a392f]"
                  />
                  <label
                    htmlFor="ContactFormEmail"
                    className="absolute left-0 top-3 text-[14px] text-[#666666] transition-all duration-400 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:font-semibold peer-focus:tracking-widest peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:uppercase"
                  >
                    Email
                  </label>
                </div>
              </div>

              <div className="relative">
                <input
                  type="tel"
                  id="ContactFormPhone"
                  name="contact[phone]"
                  placeholder=" "
                  className="peer w-full bg-transparent border-0 border-b border-[#E8E8E8] py-3 text-[14px] outline-none transition-colors duration-400 focus:border-[#4a392f]"
                />
                <label
                  htmlFor="ContactFormPhone"
                  className="absolute left-0 top-3 text-[14px] text-[#666666] transition-all duration-400 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:font-semibold peer-focus:tracking-widest peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:uppercase"
                >
                  Phone number
                </label>
              </div>

              <div className="relative">
                <textarea
                  id="ContactFormMessage"
                  name="contact[body]"
                  rows={1}
                  placeholder=" "
                  className="peer w-full bg-transparent border-0 border-b border-[#E8E8E8] py-3 text-[14px] outline-none transition-colors duration-400 focus:border-[#4a392f] resize-none min-h-[44px]"
                ></textarea>
                <label
                  htmlFor="ContactFormMessage"
                  className="absolute left-0 top-3 text-[14px] text-[#666666] transition-all duration-400 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:font-semibold peer-focus:tracking-widest peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:uppercase"
                >
                  Message
                </label>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="bg-[#E8E8E8] text-[#666666] px-10 py-3.5 rounded-full text-[12px] font-semibold uppercase tracking-[0.1em] transition-all duration-400 hover:bg-[#D8D8D8] hover:text-black cursor-pointer"
                >
                  Send
                </button>
              </div>

              <div className="mt-6">
                <p className="text-[10px] text-[#A0A0A0] leading-relaxed">
                  This site is protected by hCaptcha and the hCaptcha{" "}
                  <a href="#" className="underline decoration-[#A0A0A0] underline-offset-2">
                    Privacy Policy
                  </a>{" "}
                  and{" "}
                  <a href="#" className="underline decoration-[#A0A0A0] underline-offset-2">
                    Terms of Service
                  </a>{" "}
                  apply.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;