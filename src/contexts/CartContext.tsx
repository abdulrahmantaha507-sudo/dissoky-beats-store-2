import React, { createContext, useContext, useState, useEffect } from "react";
import { Beat, CartItem } from "../types";

interface CartContextType {
  items: CartItem[];
  addToCart: (beat: Beat, license: 'basic' | 'premium' | 'unlimited') => void;
  removeFromCart: (beatId: string) => void;
  clearCart: () => void;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = (beat: Beat, license: 'basic' | 'premium' | 'unlimited') => {
    setItems((prev) => {
      const exists = prev.find((item) => item.beat.id === beat.id);
      if (exists) {
        return prev.map((item) =>
          item.beat.id === beat.id ? { ...item, license } : item
        );
      }
      return [...prev, { beat, license }];
    });
  };

  const removeFromCart = (beatId: string) => {
    setItems((prev) => prev.filter((item) => item.beat.id !== beatId));
  };

  const clearCart = () => setItems([]);

  const total = items.reduce((acc, item) => {
    // In a real app, price would depend on license
    return acc + item.beat.price;
  }, 0);

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, clearCart, total }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
