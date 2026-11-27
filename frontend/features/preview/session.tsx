"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type CartLine = { productId: string; variant: string; quantity: number };

interface PreviewSession {
  cart: CartLine[];
  changeQuantity: (productId: string, variant: string, delta: number) => void;
}

const Context = createContext<PreviewSession | null>(null);

export function PreviewSessionProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);

  function changeQuantity(productId: string, variant: string, delta: number) {
    setCart(previous => {
      const match = previous.find(line => line.productId === productId && line.variant === variant);
      if (!match) return delta > 0 ? [...previous, { productId, variant, quantity: 1 }] : previous;
      return previous.map(line => line === match
        ? { ...line, quantity: Math.min(9, line.quantity + delta) }
        : line).filter(line => line.quantity > 0);
    });
  }

  return <Context.Provider value={{ cart, changeQuantity }}>{children}</Context.Provider>;
}

export function usePreviewSession() {
  const session = useContext(Context);
  if (!session) throw new Error("PreviewSessionProvider is required");
  return session;
}
