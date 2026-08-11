"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { products } from "@/lib/products";

export type CartItem = {
  slug: string;
  quantity: number;
};

type UserMode = "guest" | "member";
type UserSession = {
  name: string;
  mode: UserMode;
};

type CartContextValue = {
  isSessionReady: boolean;
  items: CartItem[];
  userName: string;
  userMode: UserMode;
  addItem: (slug: string) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  removeItem: (slug: string) => void;
  clearCart: () => void;
  signIn: (name: string) => void;
  continueAsGuest: () => void;
  signOut: () => void;
  totalItems: number;
  subtotal: number;
};

const CartContext = createContext<CartContextValue | null>(null);
const cartStorageKey = "product-mart-cart";
const userStorageKey = "product-mart-user";
const guestSession: UserSession = { name: "Guest", mode: "guest" };

function readSavedCart() {
  try {
    const savedCart = window.localStorage.getItem(cartStorageKey);
    if (!savedCart) {
      return [];
    }

    const parsed = JSON.parse(savedCart);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed
      .filter(
        (item): item is CartItem =>
          typeof item?.slug === "string" &&
          Number.isInteger(item.quantity) &&
          item.quantity > 0,
      )
      .map((item) => ({ slug: item.slug, quantity: item.quantity }));
  } catch {
    return [];
  }
}

function readSavedUser(): UserSession {
  try {
    const savedUser = window.localStorage.getItem(userStorageKey);
    if (!savedUser) {
      return guestSession;
    }

    const parsed = JSON.parse(savedUser) as Partial<UserSession>;
    if (parsed.mode !== "member" || typeof parsed.name !== "string") {
      return guestSession;
    }

    const name = parsed.name.trim();
    return { name: name || "Member", mode: "member" };
  } catch {
    return guestSession;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [isSessionReady, setIsSessionReady] = useState(false);
  const [items, setItems] = useState<CartItem[]>([]);
  const [userName, setUserName] = useState(guestSession.name);
  const [userMode, setUserMode] = useState<UserMode>(guestSession.mode);

  useEffect(() => {
    window.queueMicrotask(() => {
      const savedUser = readSavedUser();
      setItems(readSavedCart());
      setUserName(savedUser.name);
      setUserMode(savedUser.mode);
      setIsSessionReady(true);
    });
  }, []);

  useEffect(() => {
    if (isSessionReady) {
      window.localStorage.setItem(cartStorageKey, JSON.stringify(items));
    }
  }, [isSessionReady, items]);

  useEffect(() => {
    if (isSessionReady) {
      window.localStorage.setItem(userStorageKey, JSON.stringify({ name: userName, mode: userMode }));
    }
  }, [isSessionReady, userMode, userName]);

  const value = useMemo<CartContextValue>(() => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => {
      const product = products.find((candidate) => candidate.slug === item.slug);
      return sum + (product?.price ?? 0) * item.quantity;
    }, 0);

    return {
      isSessionReady,
      items,
      userName,
      userMode,
      addItem: (slug) => {
        setItems((current) => {
          const existing = current.find((item) => item.slug === slug);
          if (existing) {
            return current.map((item) =>
              item.slug === slug ? { ...item, quantity: item.quantity + 1 } : item,
            );
          }
          return [...current, { slug, quantity: 1 }];
        });
      },
      updateQuantity: (slug, quantity) => {
        setItems((current) =>
          current
            .map((item) => (item.slug === slug ? { ...item, quantity } : item))
            .filter((item) => item.quantity > 0),
        );
      },
      removeItem: (slug) => {
        setItems((current) => current.filter((item) => item.slug !== slug));
      },
      clearCart: () => setItems([]),
      signIn: (name) => {
        setUserName(name.trim() || "Member");
        setUserMode("member");
      },
      continueAsGuest: () => {
        setUserName("Guest");
        setUserMode("guest");
      },
      signOut: () => {
        setUserName("Guest");
        setUserMode("guest");
      },
      totalItems,
      subtotal,
    };
  }, [isSessionReady, items, userMode, userName]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}
