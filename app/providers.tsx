"use client";

import type { ReactNode } from "react";

import { CartProvider } from "../context/CartContext";
import { NavProvider } from "../context/NavContext";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <NavProvider>
      <CartProvider>{children}</CartProvider>
    </NavProvider>
  );
}
