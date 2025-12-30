"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface CartItem {
  id: number;
  image: string;
  title: string;
  topic: string;
  description: string;
  detailTitle: string;
  detailDescription: string;
  specifications: Array<{ label: string; value: string }>;
  quantity: number;
  price: number;
}

interface SidebarContextType {
  cartData: CartItem[];
  setCartData: React.Dispatch<React.SetStateAction<CartItem[]>>;
  cartLength: number;
  setCartLength: React.Dispatch<React.SetStateAction<number>>;
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export function SidebarContextProvider({ children }: { children: ReactNode }) {
  const [cartData, setCartData] = useState<CartItem[]>([]);
  const [cartLength, setCartLength] = useState<number>(0);

  return (
    <SidebarContext.Provider
      value={{
        cartData,
        setCartData,
        cartLength,
        setCartLength,
      }}
    >
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebarContext() {
  const context = useContext(SidebarContext);
  if (context === undefined) {
    throw new Error('useSidebarContext must be used within a SidebarContextProvider');
  }
  return context;
}

export { SidebarContext };

