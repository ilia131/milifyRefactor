"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type CartLine = { productId: string; variant: string; quantity: number };
export type DemoOrder = { id: string; total: number; items: number };

interface PreviewSession {
  cart: CartLine[];
  order: DemoOrder | null;
  changeQuantity: (productId: string, variant: string, delta: number) => void;
  submitOrder: (total: number) => void;
}

const Context = createContext<PreviewSession | null>(null);

export function PreviewSessionProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [order, setOrder] = useState<DemoOrder | null>(null);

  function changeQuantity(productId: string, variant: string, delta: number) {
    setCart(previous => {
      const match = previous.find(line => line.productId === productId && line.variant === variant);
      if (!match) return delta > 0 ? [...previous, { productId, variant, quantity: 1 }] : previous;
      return previous.map(line => line === match
        ? { ...line, quantity: Math.min(9, line.quantity + delta) }
        : line).filter(line => line.quantity > 0);
    });
  }

  function submitOrder(total: number) {
    if (!cart.length) return;
    setOrder({ id: "demo-order-01", total, items: cart.reduce((sum, line) => sum + line.quantity, 0) });
    setCart([]);
  }

  return <Context.Provider value={{ cart, order, changeQuantity, submitOrder }}>{children}</Context.Provider>;
}

export function usePreviewSession() {
  const session = useContext(Context);
  if (!session) throw new Error("PreviewSessionProvider is required");
  return session;
}
