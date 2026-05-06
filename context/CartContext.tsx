"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { PRODUCTS } from "../lib/products";
import type { CartItem, CheckoutTotals, Product, ShippingMethod } from "../lib/types";

const FREE_SHIPPING_THRESHOLD = 80;
const COURIER_COST = 3.5;

interface CartContextValue {
  cart: CartItem[];
  itemCount: number;
  subtotal: number;
  shipping: number;
  total: number;
  totals: CheckoutTotals;
  lastAdded: string | null;
  lastAddedProduct: Product | null;
  addToCart: (product: Product, qty?: number, selectedVariant?: string) => void;
  quickAdd: (productId: number) => void;
  removeItem: (productId: number, selectedVariant?: string) => void;
  updateQty: (productId: number, qty: number, selectedVariant?: string) => void;
  incrementQty: (productId: number, selectedVariant?: string) => void;
  decrementQty: (productId: number, selectedVariant?: string) => void;
  clearCart: () => void;
  getShippingCost: (method?: ShippingMethod) => number;
}

const CartContext = createContext<CartContextValue | null>(null);

function sameLineItem(
  item: CartItem,
  productId: number,
  selectedVariant?: string,
) {
  return item.id === productId && item.selectedVariant === selectedVariant;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [lastAdded, setLastAdded] = useState<string | null>(null);
  const [lastAddedProduct, setLastAddedProduct] = useState<Product | null>(null);

  const addToCart = useCallback(
    (product: Product, qty = 1, selectedVariant?: string) => {
      setLastAddedProduct(product);
      setLastAdded(product.id + Date.now().toString());
      setCart((prev) => {
        const existing = prev.find((item) =>
          sameLineItem(item, product.id, selectedVariant),
        );

        if (existing) {
          return prev.map((item) =>
            sameLineItem(item, product.id, selectedVariant)
              ? { ...item, qty: item.qty + qty }
              : item,
          );
        }

        return [
          ...prev,
          {
            ...product,
            qty,
            selectedVariant,
          },
        ];
      });
    },
    [],
  );

  const quickAdd = useCallback((productId: number) => {
    const product = PRODUCTS.find((entry) => entry.id === productId);

    if (!product) {
      return;
    }

    setLastAddedProduct(product);
    setLastAdded(product.id + Date.now().toString());
    addToCart(product, 1);
  }, [addToCart]);

  const removeItem = useCallback((productId: number, selectedVariant?: string) => {
    setCart((prev) =>
      prev.filter((item) => !sameLineItem(item, productId, selectedVariant)),
    );
  }, []);

  const updateQty = useCallback(
    (productId: number, qty: number, selectedVariant?: string) => {
      if (qty <= 0) {
        removeItem(productId, selectedVariant);
        return;
      }

      setCart((prev) =>
        prev.map((item) =>
          sameLineItem(item, productId, selectedVariant) ? { ...item, qty } : item,
        ),
      );
    },
    [removeItem],
  );

  const incrementQty = useCallback((productId: number, selectedVariant?: string) => {
    setCart((prev) =>
      prev.map((item) =>
        sameLineItem(item, productId, selectedVariant)
          ? { ...item, qty: item.qty + 1 }
          : item,
      ),
    );
  }, []);

  const decrementQty = useCallback((productId: number, selectedVariant?: string) => {
    setCart((prev) => {
      const existing = prev.find((item) =>
        sameLineItem(item, productId, selectedVariant),
      );

      if (!existing) {
        return prev;
      }

      if (existing.qty <= 1) {
        return prev.filter(
          (item) => !sameLineItem(item, productId, selectedVariant),
        );
      }

      return prev.map((item) =>
        sameLineItem(item, productId, selectedVariant)
          ? { ...item, qty: item.qty - 1 }
          : item,
      );
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart],
  );

  const getShippingCost = useCallback(
    (method: ShippingMethod = "courier") => {
      if (method === "pickup" || subtotal >= FREE_SHIPPING_THRESHOLD) {
        return 0;
      }

      return COURIER_COST;
    },
    [subtotal],
  );

  const shipping = useMemo(() => getShippingCost("courier"), [getShippingCost]);
  const total = useMemo(() => subtotal + shipping, [subtotal, shipping]);
  const itemCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart],
  );

  const totals = useMemo<CheckoutTotals>(
    () => ({
      subtotal,
      shipping,
      total,
      qualifiesForFreeShipping: subtotal >= FREE_SHIPPING_THRESHOLD,
    }),
    [subtotal, shipping, total],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      itemCount,
      subtotal,
      shipping,
      total,
      totals,
      lastAdded,
      lastAddedProduct,
      addToCart,
      quickAdd,
      removeItem,
      updateQty,
      incrementQty,
      decrementQty,
      clearCart,
      getShippingCost,
    }),
    [
      cart,
      itemCount,
      subtotal,
      shipping,
      total,
      totals,
      lastAdded,
      lastAddedProduct,
      addToCart,
      quickAdd,
      removeItem,
      updateQty,
      incrementQty,
      decrementQty,
      clearCart,
      getShippingCost,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}
