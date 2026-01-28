import React, { createContext, useContext, useState, ReactNode } from 'react';

export type PriceType = "retail" | "wholesale";

interface ShopContextType {
  priceType: PriceType;
  setPriceType: (priceType: PriceType) => void;
  getPrice: (product: any) => number;
  formatKsh: (amount: number) => string;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [priceType, setPriceType] = useState<PriceType>("retail");

  const getPrice = (product: any) => {
    return product[`price_${priceType}`];
  };

  const ksh = new Intl.NumberFormat("en-KE", { style: "currency", currency: "KES" }).format;
  const formatKsh = (amount: number) => ksh(amount).replace("KES", "Ksh");

  const value = {
    priceType,
    setPriceType,
    getPrice,
    formatKsh,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (context === undefined) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};