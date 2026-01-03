"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, HelpCircle } from "lucide-react";
import AnnouncementBar from "@/components/sections/announcement-bar";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { useCart } from "@/context/CartContext";

const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi", "Jammu and Kashmir",
  "Ladakh", "Puducherry"
];

export default function CheckoutPage() {
  const { items, getTotalPrice, getTotalItems } = useCart();
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    companyName: "",
    streetAddress: "",
    apartment: "",
    country: "India",
    city: "",
    state: "Andhra Pradesh",
    pinCode: "",
    phone: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 10);
    setFormData((prev) => ({
      ...prev,
      phone: value,
    }));
    
    // Clear error when user starts typing
    if (errors.phone) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.phone;
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!formData.streetAddress.trim()) {
      newErrors.streetAddress = "Street address is required";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!formData.state) {
      newErrors.state = "State is required";
    }

    if (!formData.pinCode.trim()) {
      newErrors.pinCode = "PIN code is required";
    } else if (!/^\d{6}$/.test(formData.pinCode)) {
      newErrors.pinCode = "PIN code must be 6 digits";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone is required";
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ""))) {
      newErrors.phone = "Phone must be 10 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Handle form submission
      console.log("Form submitted:", formData);
      // Navigate to shipping/payment page
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-white">
        <AnnouncementBar />
        <Header />
        <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-10">
          <div className="container mx-auto max-w-4xl text-center">
            <h1 className="text-2xl font-bold text-black mb-4">Your cart is empty</h1>
            <Link
              href="/cart"
              className="inline-block px-6 py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
            >
              Return to Cart
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <AnnouncementBar />
      <Header />
      
      <div className="pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-12">
        <div className="container mx-auto max-w-3xl">
          {/* Header */}
          <div className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl font-light text-black mb-2 tracking-wide">Checkout</h1>
            <Link
              href="/cart"
              className="inline-flex items-center gap-2 text-xs font-medium text-gray-500 hover:text-black transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Return to Cart</span>
            </Link>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8 sm:space-y-10">
            {/* Information Section */}
            <div className="pb-6 sm:pb-8">
              <h2 className="text-sm font-medium text-black mb-4 uppercase tracking-widest">Information</h2>
              <div>
                <label htmlFor="email" className="block text-xs font-medium text-gray-700 mb-1.5">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-0 py-2.5 text-sm border-b ${
                    errors.email ? "border-red-500" : "border-gray-300"
                  } bg-transparent text-black focus:outline-none focus:border-black transition-colors placeholder:text-gray-400`}
                  placeholder="your@email.com"
                />
                {errors.email && (
                  <p className="text-xs text-red-500 mt-1.5">{errors.email}</p>
                )}
              </div>
            </div>

            {/* Shipping Address Section */}
            <div className="pb-6 sm:pb-8">
              <h2 className="text-sm font-medium text-black mb-4 uppercase tracking-widest">Shipping Address</h2>
              
              <div className="space-y-4 sm:space-y-5">
                {/* First Name and Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label htmlFor="firstName" className="block text-xs font-medium text-gray-700 mb-1.5">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      value={formData.firstName}
                      onChange={handleChange}
                      className={`w-full px-0 py-2.5 text-sm border-b ${
                        errors.firstName ? "border-red-500" : "border-gray-300"
                      } bg-transparent text-black focus:outline-none focus:border-black transition-colors`}
                    />
                    {errors.firstName && (
                      <p className="text-xs text-red-500 mt-1.5">{errors.firstName}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-xs font-medium text-gray-700 mb-1.5">
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      value={formData.lastName}
                      onChange={handleChange}
                      className={`w-full px-0 py-2.5 text-sm border-b ${
                        errors.lastName ? "border-red-500" : "border-gray-300"
                      } bg-transparent text-black focus:outline-none focus:border-black transition-colors`}
                    />
                    {errors.lastName && (
                      <p className="text-xs text-red-500 mt-1.5">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                {/* Company Name */}
                <div>
                  <label htmlFor="companyName" className="block text-xs font-medium text-gray-700 mb-1.5">
                    Company Name <span className="text-gray-400 text-xs font-normal">(Optional)</span>
                  </label>
                  <input
                    id="companyName"
                    name="companyName"
                    type="text"
                    value={formData.companyName}
                    onChange={handleChange}
                    className="w-full px-0 py-2.5 text-sm border-b border-gray-300 bg-transparent text-black focus:outline-none focus:border-black transition-colors placeholder:text-gray-400"
                    placeholder="Company name (optional)"
                  />
                </div>

                {/* Street Address */}
                <div>
                  <label htmlFor="streetAddress" className="block text-xs font-medium text-gray-700 mb-1.5">
                    Street Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="streetAddress"
                    name="streetAddress"
                    type="text"
                    value={formData.streetAddress}
                    onChange={handleChange}
                    className={`w-full px-0 py-2.5 text-sm border-b ${
                      errors.streetAddress ? "border-red-500" : "border-gray-300"
                    } bg-transparent text-black focus:outline-none focus:border-black transition-colors placeholder:text-gray-400`}
                    placeholder="House number and street name"
                  />
                  {errors.streetAddress && (
                    <p className="text-xs text-red-500 mt-1.5">{errors.streetAddress}</p>
                  )}
                </div>

                {/* Apartment */}
                <div>
                  <label htmlFor="apartment" className="block text-xs font-medium text-gray-700 mb-1.5">
                    Apartment, suite, unit, etc. <span className="text-gray-400 text-xs font-normal">(optional)</span>
                  </label>
                  <input
                    id="apartment"
                    name="apartment"
                    type="text"
                    value={formData.apartment}
                    onChange={handleChange}
                    className="w-full px-0 py-2.5 text-sm border-b border-gray-300 bg-transparent text-black focus:outline-none focus:border-black transition-colors placeholder:text-gray-400"
                    placeholder="Apartment, suite, unit, etc. (optional)"
                  />
                </div>

                {/* Country/Region */}
                <div>
                  <label htmlFor="country" className="block text-xs font-medium text-gray-700 mb-1.5">
                    Country / Region <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="country"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className="w-full px-0 py-2.5 pr-8 text-sm border-b border-gray-300 bg-transparent text-black focus:outline-none focus:border-black transition-colors appearance-none cursor-pointer"
                    >
                      <option value="India">India</option>
                    </select>
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Town/City, State, PIN Code */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                  <div>
                    <label htmlFor="city" className="block text-xs font-medium text-gray-700 mb-1.5">
                      Town / City <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      value={formData.city}
                      onChange={handleChange}
                      className={`w-full px-0 py-2.5 text-sm border-b ${
                        errors.city ? "border-red-500" : "border-gray-300"
                      } bg-transparent text-black focus:outline-none focus:border-black transition-colors`}
                    />
                    {errors.city && (
                      <p className="text-xs text-red-500 mt-1.5">{errors.city}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="state" className="block text-xs font-medium text-gray-700 mb-1.5">
                      State <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="state"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        className={`w-full px-0 py-2.5 pr-8 text-sm border-b ${
                          errors.state ? "border-red-500" : "border-gray-300"
                        } bg-transparent text-black focus:outline-none focus:border-black transition-colors appearance-none cursor-pointer`}
                      >
                        {indianStates.map((state) => (
                          <option key={state} value={state}>
                            {state}
                          </option>
                        ))}
                      </select>
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none">
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                    {errors.state && (
                      <p className="text-xs text-red-500 mt-1.5">{errors.state}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="pinCode" className="block text-xs font-medium text-gray-700 mb-1.5">
                      PIN Code <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="pinCode"
                      name="pinCode"
                      type="text"
                      value={formData.pinCode}
                      onChange={handleChange}
                      maxLength={6}
                      className={`w-full px-0 py-2.5 text-sm border-b ${
                        errors.pinCode ? "border-red-500" : "border-gray-300"
                      } bg-transparent text-black focus:outline-none focus:border-black transition-colors placeholder:text-gray-400`}
                      placeholder="123456"
                    />
                    {errors.pinCode && (
                      <p className="text-xs text-red-500 mt-1.5">{errors.pinCode}</p>
                    )}
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-xs font-medium text-gray-700 mb-1.5">
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handlePhoneChange}
                      className={`w-full px-0 py-2.5 pr-8 text-sm border-b ${
                        errors.phone ? "border-red-500" : "border-gray-300"
                      } bg-transparent text-black focus:outline-none focus:border-black transition-colors placeholder:text-gray-400`}
                      placeholder="9876543210"
                      maxLength={10}
                    />
                    <button
                      type="button"
                      className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition-colors focus:outline-none"
                      aria-label="Phone number help"
                    >
                      <HelpCircle size={16} />
                    </button>
                  </div>
                  {errors.phone && (
                    <p className="text-xs text-red-500 mt-1.5">{errors.phone}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 border-t border-gray-200">
              <Link
                href="/cart"
                className="text-xs font-medium text-gray-500 hover:text-black transition-colors"
              >
                &lt; Return to Cart
              </Link>
              <button
                type="submit"
                className="w-full sm:w-auto px-10 py-3 bg-black text-white text-xs font-medium uppercase tracking-widest hover:bg-gray-900 transition-colors duration-200"
              >
                Continue to Shipping &gt;
              </button>
            </div>
          </form>
        </div>
      </div>

      <Footer />
    </main>
  );
}

