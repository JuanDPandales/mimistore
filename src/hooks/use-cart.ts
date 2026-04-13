import { useState, useEffect, useCallback } from "react";
import type { Product, CartItem, Cart } from "@/types";

const STORAGE_KEY = "mimi_cart";

export function useCart() {
  const [cart, setCart] = useState<Cart>({ items: [], total: 0 });
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setCart(JSON.parse(raw));
    } catch {
      /* ignore corrupt data */
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart, isHydrated]);

  const total = useCallback(
    (items: CartItem[]) =>
      items.reduce((s, i) => s + i.product.price * i.quantity, 0),
    [],
  );

  const addToCart = useCallback(
    (product: Product, qty = 1) => {
      setCart((prev) => {
        const exists = prev.items.find((i) => i.product.id === product.id);
        const items = exists
          ? prev.items.map((i) =>
              i.product.id === product.id
                ? { ...i, quantity: i.quantity + qty }
                : i,
            )
          : [...prev.items, { product, quantity: qty }];
        return { items, total: total(items) };
      });
    },
    [total],
  );

  const removeFromCart = useCallback(
    (id: number) => {
      setCart((prev) => {
        const items = prev.items.filter((i) => i.product.id !== id);
        return { items, total: total(items) };
      });
    },
    [total],
  );

  const updateQuantity = useCallback(
    (id: number, qty: number) => {
      if (qty <= 0) return removeFromCart(id);
      setCart((prev) => {
        const items = prev.items.map((i) =>
          i.product.id === id ? { ...i, quantity: qty } : i,
        );
        return { items, total: total(items) };
      });
    },
    [total, removeFromCart],
  );

  const getTotalItems = useCallback(
    () => cart.items.reduce((s, i) => s + i.quantity, 0),
    [cart.items],
  );

  return { cart, addToCart, removeFromCart, updateQuantity, getTotalItems };
}
