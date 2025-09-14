import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Shop = "shop1" | "shop2";
export type PriceType = "retail" | "wholesale";

interface ShopContextType {
  shop: Shop;
  priceType: PriceType;
  setShop: (shop: Shop) => void;
  setPriceType: (priceType: PriceType) => void;
  getPrice: (product: any) => number;
  formatKsh: (amount: number) => string;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [shop, setShop] = useState<Shop>("shop1");
  const [priceType, setPriceType] = useState<PriceType>("retail");

  const getPrice = (product: any) => {
    const shopKey = shop === "shop1" ? "tala" : "machakos";
    return product[`price_${shopKey}_${priceType}`];
  };

  const ksh = new Intl.NumberFormat("en-KE", { style: "currency", currency: "KES" }).format;
  const formatKsh = (amount: number) => ksh(amount).replace("KES", "Ksh");

  const value = {
    shop,
    priceType,
    setShop,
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