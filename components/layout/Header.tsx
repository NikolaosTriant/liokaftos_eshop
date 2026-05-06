"use client";

import { useCart } from "../../context/CartContext";
import { useNav } from "../../context/NavContext";

export function Header() {
  const { itemCount } = useCart();
  const { nav, toggleCart, openSearch, toggleMenu, setCurrentBrand } = useNav();

  const goToBrand = (brand: "Όλα" | "Bee Keeper" | "Mizutani" | "Poppin Yang" | "Styling" | "Αξεσουάρ") => {
    setCurrentBrand(brand);
    nav("shop");
  };

  return (
    <header className="hdr">
      <div className="header-logo">
        <button className="hdr-logo logo-wrap" onClick={() => nav("home")} type="button">
          <span className="logo-mark">
            <img
              src="/Logo_Mark.png"
              alt="mark"
              style={{ height: "44px", width: "auto" }}
            />
          </span>
          <div
            className="logo-wordmarks logo-text-col"
            style={{ height: "34px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}
          >
            <img
              src="/LIOKAFTOS.png"
              alt="LIOKAFTOS"
              style={{ height: "18px", width: "auto" }}
            />
            <img
              src="/HAIR_STUDIO.png"
              alt="HAIR STUDIO"
              style={{ height: "11px", width: "auto", marginTop: 0 }}
            />
          </div>
        </button>
      </div>

      <nav className="hdr-desktop-nav desktop-nav" aria-label="Desktop navigation">
        <button className="hdr-nav-item" onClick={() => nav("home")} type="button">
          Αρχική
        </button>
        <button className="hdr-nav-item" onClick={() => goToBrand("Όλα")} type="button">
          Κατάστημα
        </button>
        <div className="nav-brands hdr-nav-dropdown">
          <button className="hdr-nav-item" type="button">
            Brands ▾
          </button>
          <div className="nav-dropdown hdr-nav-sub">
            <button onClick={() => goToBrand("Bee Keeper")} type="button">
              Bee Keeper
            </button>
            <button onClick={() => goToBrand("Mizutani")} type="button">
              Mizutani
            </button>
            <button onClick={() => goToBrand("Poppin Yang")} type="button">
              Poppin Yang
            </button>
            <button onClick={() => goToBrand("Styling")} type="button">
              Styling
            </button>
            <button onClick={() => goToBrand("Αξεσουάρ")} type="button">
              Αξεσουάρ
            </button>
          </div>
        </div>
        <button className="hdr-nav-item" onClick={() => nav("contact")} type="button">
          Επικοινωνία
        </button>
      </nav>

      <div className="hdr-right header-actions">
        <button
          aria-label="Άνοιγμα αναζήτησης"
          className="hdr-btn hdr-search-btn"
          onClick={openSearch}
          type="button"
        >
          ⌕
        </button>

        <button
          aria-label="Άνοιγμα καλαθιού"
          className="hdr-btn relative icon-cart"
          onClick={toggleCart}
          type="button"
        >
          🛒
          {itemCount > 0 ? <span className="cart-badge">{itemCount}</span> : null}
        </button>

        <button
          aria-label="Άνοιγμα μενού"
          className="hdr-btn hdr-menu-btn"
          onClick={toggleMenu}
          type="button"
        >
          ☰
        </button>
      </div>
    </header>
  );
}
