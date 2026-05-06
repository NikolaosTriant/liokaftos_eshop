"use client";

import { CartDrawer } from "../components/layout/CartDrawer";
import { Footer } from "../components/layout/Footer";
import { Header } from "../components/layout/Header";
import { MobileNavDrawer } from "../components/layout/MobileNavDrawer";
import { SearchOverlay } from "../components/layout/SearchOverlay";
import { AddToCartToast } from "../components/shared/AddToCartToast";
import { ConfirmView } from "../components/views/ConfirmView";
import { ContactView } from "../components/views/ContactView";
import { CheckoutView } from "../components/views/CheckoutView";
import { CartPageView } from "../components/views/CartPageView";
import { HomeView } from "../components/views/HomeView";
import { ProductView } from "../components/views/ProductView";
import { ReturnsView } from "../components/views/ReturnsView";
import { ShopView } from "../components/views/ShopView";
import { TermsView } from "../components/views/TermsView";
import { TrackingView } from "../components/views/TrackingView";
import { useNav } from "../context/NavContext";

function ActiveView() {
  const { activeView } = useNav();

  switch (activeView) {
    case "confirm":
      return <ConfirmView />;
    case "checkout":
      return <CheckoutView />;
    case "cart-page":
      return <CartPageView />;
    case "contact":
      return <ContactView />;
    case "tracking":
      return <TrackingView />;
    case "product":
      return <ProductView />;
    case "returns":
      return <ReturnsView />;
    case "terms":
      return <TermsView />;
    case "shop":
      return <ShopView />;
    case "home":
    default:
      return <HomeView />;
  }
}

export default function Home() {
  const { activeView } = useNav();
  const shellViews = new Set(["home", "shop", "contact", "returns", "terms", "tracking"]);
  const hasShell = shellViews.has(activeView);

  return (
    <>
      {hasShell ? <Header /> : null}
      <main className="app-shell">
        <ActiveView />
      </main>
      {hasShell ? <Footer /> : null}
      {hasShell ? <MobileNavDrawer /> : null}
      {hasShell ? <SearchOverlay /> : null}
      <CartDrawer />
      <AddToCartToast />
    </>
  );
}
