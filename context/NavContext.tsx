"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { BrandFilter, NavState, NavView } from "../lib/types";

interface NavContextValue extends NavState {
  setCurrentBrand: (brand: BrandFilter) => void;
  setSelectedProductId: (productId: number | null) => void;
  openProduct: (productId: number) => void;
  nav: (view: NavView) => void;
  openMenu: () => void;
  closeMenu: () => void;
  toggleMenu: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  toggleSearch: () => void;
}

const NavContext = createContext<NavContextValue | null>(null);

const initialState: NavState = {
  activeView: "home",
  currentBrand: "Όλα",
  selectedProductId: null,
  isCartOpen: false,
  isMenuOpen: false,
  isSearchOpen: false,
};

export function NavProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<NavState>(initialState);

  const setCurrentBrand = useCallback((brand: BrandFilter) => {
    setState((prev) => ({ ...prev, currentBrand: brand }));
  }, []);

  const setSelectedProductId = useCallback((productId: number | null) => {
    setState((prev) => ({ ...prev, selectedProductId: productId }));
  }, []);

  const openProduct = useCallback((productId: number) => {
    setState((prev) => ({
      ...prev,
      selectedProductId: productId,
      activeView: "product",
      isMenuOpen: false,
      isSearchOpen: false,
    }));
  }, []);

  // Single navigation implementation only. Never wrap or override this.
  const nav = useCallback((view: NavView) => {
    setState((prev) => ({
      ...prev,
      activeView: view,
      isMenuOpen: false,
      isSearchOpen: false,
    }));
  }, []);

  const openMenu = useCallback(() => {
    setState((prev) => ({ ...prev, isMenuOpen: true }));
  }, []);

  const closeMenu = useCallback(() => {
    setState((prev) => ({ ...prev, isMenuOpen: false }));
  }, []);

  const toggleMenu = useCallback(() => {
    setState((prev) => ({ ...prev, isMenuOpen: !prev.isMenuOpen }));
  }, []);

  const openCart = useCallback(() => {
    setState((prev) => ({ ...prev, isCartOpen: true }));
  }, []);

  const closeCart = useCallback(() => {
    setState((prev) => ({ ...prev, isCartOpen: false }));
  }, []);

  const toggleCart = useCallback(() => {
    setState((prev) => ({ ...prev, isCartOpen: !prev.isCartOpen }));
  }, []);

  const openSearch = useCallback(() => {
    setState((prev) => ({ ...prev, isSearchOpen: true, isMenuOpen: false }));
  }, []);

  const closeSearch = useCallback(() => {
    setState((prev) => ({ ...prev, isSearchOpen: false }));
  }, []);

  const toggleSearch = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isSearchOpen: !prev.isSearchOpen,
      isMenuOpen: prev.isSearchOpen ? prev.isMenuOpen : false,
    }));
  }, []);

  const value = useMemo<NavContextValue>(
    () => ({
      ...state,
      setCurrentBrand,
      setSelectedProductId,
      openProduct,
      nav,
      openMenu,
      closeMenu,
      toggleMenu,
      openCart,
      closeCart,
      toggleCart,
      openSearch,
      closeSearch,
      toggleSearch,
    }),
    [
      state,
      setCurrentBrand,
      setSelectedProductId,
      openProduct,
      nav,
      openMenu,
      closeMenu,
      toggleMenu,
      openCart,
      closeCart,
      toggleCart,
      openSearch,
      closeSearch,
      toggleSearch,
    ],
  );

  return <NavContext.Provider value={value}>{children}</NavContext.Provider>;
}

export function useNav() {
  const context = useContext(NavContext);

  if (!context) {
    throw new Error("useNav must be used within a NavProvider");
  }

  return context;
}
