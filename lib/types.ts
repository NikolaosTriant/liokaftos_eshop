export type NavView =
  | "home"
  | "shop"
  | "product"
  | "cart-page"
  | "checkout"
  | "confirm"
  | "tracking"
  | "contact"
  | "returns"
  | "terms";

export type BrandFilter =
  | "Όλα"
  | "Bee Keeper"
  | "Mizutani"
  | "Poppin Yang"
  | "Ψαλίδια"
  | "Styling"
  | "Περιποίηση"
  | "Αξεσουάρ";

export type ProductBrand =
  | "Bee Keeper"
  | "Mizutani"
  | "Poppin Yang"
  | "Styling"
  | "Αξεσουάρ";

export type ProductCategory =
  | "Ψαλίδια"
  | "Styling"
  | "Περιποίηση"
  | "Αξεσουάρ";

export type ProductBadge = "NEW" | "TOP SELLER" | "PREMIUM" | "BEST SELLER";

export type ProductSpec = [key: string, value: string];

export interface Product {
  id: number;
  brand: ProductBrand;
  cat: ProductCategory;
  name: string;
  sub: string;
  price: number;
  badge?: ProductBadge;
  desc: string;
  specs: ProductSpec[];
  variants: string[];
  color: string;
  icon: string;
}

export interface CartItem extends Product {
  qty: number;
  selectedVariant?: string;
}

export interface NavState {
  activeView: NavView;
  currentBrand: BrandFilter;
  selectedProductId: number | null;
  isCartOpen: boolean;
  isMenuOpen: boolean;
  isSearchOpen: boolean;
}

export type ShippingMethod = "courier" | "pickup";
export type PaymentMethod = "card" | "bank" | "cod";

export interface CheckoutTotals {
  subtotal: number;
  shipping: number;
  total: number;
  qualifiesForFreeShipping: boolean;
}
