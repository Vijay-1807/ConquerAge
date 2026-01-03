"use client";

import React, { useState, useRef } from "react";
import { UserCircle, Package, MapPin, CreditCard, LogOut, MessageCircle, ArrowLeft, ArrowRight, Phone } from "lucide-react";
import AnnouncementBar from "@/components/sections/announcement-bar";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";

const countryCodes = [
  { code: "+91", country: "India" },
  { code: "+1", country: "US" },
  { code: "+44", country: "UK" },
  { code: "+86", country: "China" },
  { code: "+81", country: "Japan" },
  { code: "+49", country: "Germany" },
  { code: "+33", country: "France" },
  { code: "+39", country: "Italy" },
  { code: "+34", country: "Spain" },
  { code: "+61", country: "Australia" },
  { code: "+971", country: "UAE" },
  { code: "+65", country: "Singapore" },
  { code: "+60", country: "Malaysia" },
  { code: "+66", country: "Thailand" },
  { code: "+62", country: "Indonesia" },
  { code: "+27", country: "South Africa" },
  { code: "+55", country: "Brazil" },
  { code: "+52", country: "Mexico" },
  { code: "+7", country: "Russia" },
  { code: "+82", country: "South Korea" },
];

type LoginMethod = "sms" | "whatsapp" | null;

export default function AccountPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [phone, setPhone] = useState("");
  const [selectedCountryCode, setSelectedCountryCode] = useState("+91");
  const [loginMethod, setLoginMethod] = useState<LoginMethod>(null);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [showOtp, setShowOtp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [name, setName] = useState("John Doe");
  const [email, setEmail] = useState("john.doe@example.com");
  const [phoneNumber, setPhoneNumber] = useState("+91 9876543210");
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const isIndia = selectedCountryCode === "+91";

  const handlePhoneSubmit = async (method: LoginMethod) => {
    if (!phone || phone.length < 10) {
      alert("Please enter a valid phone number");
      return;
    }
    setIsLoading(true);
    setLoginMethod(method);
    setTimeout(() => {
      setIsLoading(false);
      setShowOtp(true);
    }, 1000);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d$/.test(value) && value !== "") return;
    const newOtp = [...otp];
    newOtp[index] = value.replace(/\D/g, "").slice(0, 1);
    setOtp(newOtp);
    if (value && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
    if (e.key === "ArrowLeft" && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
    if (e.key === "ArrowRight" && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    const newOtp = ["", "", "", "", "", ""];
    pastedData.split("").forEach((char, index) => {
      if (index < 6) {
        newOtp[index] = char;
      }
    });
    setOtp(newOtp);
    const lastIndex = Math.min(pastedData.length - 1, 5);
    setTimeout(() => {
      otpInputRefs.current[lastIndex]?.focus();
    }, 0);
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpValue = otp.join("");
    if (otpValue.length !== 6) {
      alert("Please enter the complete 6-digit OTP");
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsLoggedIn(true);
      setShowOtp(false);
      setOtp(["", "", "", "", "", ""]);
      setLoginMethod(null);
    }, 1000);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setPhone("");
    setOtp(["", "", "", "", "", ""]);
    setShowOtp(false);
    setLoginMethod(null);
  };

  const handleBackToPhone = () => {
    setShowOtp(false);
    setOtp(["", "", "", "", "", ""]);
    setLoginMethod(null);
  };

  const handleResendOtp = () => {
    if (loginMethod) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setOtp(["", "", "", "", "", ""]);
        otpInputRefs.current[0]?.focus();
      }, 800);
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <AnnouncementBar />
      <Header />
      
      <div className="pt-16 pb-8 px-4 sm:px-6">
        <div className="container mx-auto max-w-md flex items-center justify-center min-h-[calc(100vh-180px)]">
          {!isLoggedIn ? (
            !showOtp ? (
              <div className="w-full max-w-[400px] bg-white border border-[#e5e5e5] rounded-2xl p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                <div className="text-center mb-8">
                  <h1 className="text-xl font-light text-black mb-2 tracking-[0.2em] uppercase">
                    L O G I N
                  </h1>
                  <p className="text-sm text-gray-600 opacity-50">
                    Sign in to access your orders & drops
                  </p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-medium text-gray-500 uppercase tracking-[0.1em] mb-2.5">
                      Phone Number
                    </label>
                    <div className="flex items-center gap-2 h-[52px] border border-[#e5e5e5] rounded-[10px] px-4 focus-within:border-black transition-colors">
                      <select
                        value={selectedCountryCode}
                        onChange={(e) => setSelectedCountryCode(e.target.value)}
                        className="flex-shrink-0 bg-transparent border-none outline-none text-sm font-medium text-black cursor-pointer appearance-none pr-2"
                      >
                        {countryCodes.map((country) => (
                          <option key={country.code} value={country.code}>
                            {country.code}
                          </option>
                        ))}
                      </select>
                      <div className="w-[0.5px] h-5 bg-gray-300"></div>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, "");
                          setPhone(value);
                        }}
                        placeholder="Enter phone number"
                        className="flex-1 border-none outline-none text-base font-medium text-black placeholder:text-gray-400 bg-transparent"
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2 opacity-60">
                      We'll send a one-time code to your phone
                    </p>
                  </div>

                  <div className="space-y-3">
                    <button
                      type="button"
                      onClick={() => handlePhoneSubmit(isIndia ? "sms" : "whatsapp")}
                      disabled={isLoading || !phone || phone.length < 10}
                      className="w-full h-[52px] bg-black text-white text-sm font-medium tracking-wider rounded-[10px] hover:bg-[#111] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Sending...</span>
                        </div>
                      ) : (
                        "CONTINUE WITH OTP"
                      )}
                    </button>
                    
                    {isIndia && (
                      <button
                        type="button"
                        onClick={() => handlePhoneSubmit("whatsapp")}
                        disabled={isLoading || !phone || phone.length < 10}
                        className="w-full text-[10px] text-gray-500 hover:text-black hover:underline transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Use WhatsApp instead
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleOtpSubmit} className="w-full max-w-[400px] bg-white border border-[#e5e5e5] rounded-2xl p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                <div className="text-center mb-8">
                  <h2 className="text-lg font-medium text-black mb-6">
                    Enter 6-digit OTP
                  </h2>
                  
                  <div className="flex justify-center gap-2.5 mb-6">
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        ref={(el) => {
                          otpInputRefs.current[index] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(index, e)}
                        onPaste={handleOtpPaste}
                        className="w-12 h-12 text-center text-lg font-semibold border border-[#e5e5e5] rounded focus:outline-none focus:border-black transition-all bg-white text-black"
                        style={{ caretColor: "transparent" }}
                      />
                    ))}
                  </div>
                  
                  <p className="text-sm text-[#666]">
                    Didn't receive OTP?{" "}
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      className="text-black hover:underline font-medium transition-colors"
                    >
                      Resend
                    </button>
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handleBackToPhone}
                    className="flex-1 h-[52px] border border-[#e5e5e5] bg-white text-[#666] rounded-[10px] font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                  >
                    <ArrowLeft size={16} />
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading || otp.join("").length !== 6}
                    className="flex-1 h-[52px] bg-[#666] text-white rounded-[10px] font-medium hover:bg-[#555] transition-colors flex items-center justify-center gap-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <>
                        Verify
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )
          ) : (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-light text-black mb-1">My Account</h1>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-black border border-gray-300 rounded transition-colors"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white border border-gray-200 rounded p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center">
                      <UserCircle className="text-white" size={20} />
                    </div>
                    <div>
                      <h2 className="text-lg font-medium text-black">Profile</h2>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-0 py-2 text-sm border-b border-gray-300 bg-transparent text-black focus:outline-none focus:border-black transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Email
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-0 py-2 text-sm border-b border-gray-300 bg-transparent text-black focus:outline-none focus:border-black transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="w-full px-0 py-2 text-sm border-b border-gray-300 bg-transparent text-black focus:outline-none focus:border-black transition-colors"
                      />
                    </div>

                    <button className="w-full py-2.5 px-4 bg-black text-white text-sm font-medium hover:bg-gray-800 transition-colors mt-4">
                      Save Changes
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-white border border-gray-200 rounded p-6">
                    <h3 className="text-base font-medium text-black mb-4">Quick Links</h3>
                    <div className="space-y-2">
                      <a
                        href="/account/orders"
                        className="flex items-center gap-3 p-2 rounded hover:bg-gray-50 transition-colors text-sm text-gray-700 hover:text-black"
                      >
                        <Package size={18} />
                        <span>My Orders</span>
                      </a>
                      <a
                        href="/account/addresses"
                        className="flex items-center gap-3 p-2 rounded hover:bg-gray-50 transition-colors text-sm text-gray-700 hover:text-black"
                      >
                        <MapPin size={18} />
                        <span>Addresses</span>
                      </a>
                      <a
                        href="/account/payment"
                        className="flex items-center gap-3 p-2 rounded hover:bg-gray-50 transition-colors text-sm text-gray-700 hover:text-black"
                      >
                        <CreditCard size={18} />
                        <span>Payment Methods</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}
