"use client";

import { ProductCard } from "../shared/ProductCard";
import { HERO_IMAGE, INTERIOR_IMAGE } from "../../lib/brand-images";
import { PRODUCTS } from "../../lib/products";
import { useNav } from "../../context/NavContext";

const FEATURED_PRODUCTS = PRODUCTS.slice(0, 4);

export function HomeView() {
  const { nav, openProduct, setCurrentBrand } = useNav();

  const goToShopFilter = (brand: Parameters<typeof setCurrentBrand>[0]) => {
    setCurrentBrand(brand);
    nav("shop");
  };

  const scrollToSection = () => {
    document.getElementById("brand-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <div className="hero">
        <img alt="" className="hero-img" src={HERO_IMAGE} />
        <div className="hero-gradient" />
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="hero-eyebrow">ΕΠΑΓΓΕΛΜΑΤΙΚΑ ΠΡΟΪΟΝΤΑ</div>
          <h1 className="hero-h1">
            ΤΑ ΕΡΓΑΛΕΙΑ
            <br />
            ΤΩΝ <em>PRO.</em>
          </h1>
          <p className="hero-p">
            Ψαλίδια, προϊόντα styling και περιποίησης που χρησιμοποιεί η ομάδα LIOKAFTOS.
          </p>
          <div className="hero-ctas">
            <button className="btn btn-primary" onClick={() => nav("shop")} type="button">
              ΑΓΟΡΑ ΤΩΡΑ
            </button>
            <button className="btn btn-ghost" onClick={scrollToSection} type="button">
              ↓ BRANDS
            </button>
          </div>
        </div>
      </div>

      <div className="trust-strip">
        <div className="trust-item">
          <svg viewBox="0 0 24 24">
            <path d="M5 12l5 5L20 7" />
          </svg>
          <span className="trust-label">
            Επαγγελματική
            <br />
            Ποιότητα
          </span>
        </div>
        <div className="trust-item">
          <svg viewBox="0 0 24 24">
            <rect height="13" width="15" x="1" y="3" />
            <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
            <circle cx="5.5" cy="18.5" r="2.5" />
            <circle cx="18.5" cy="18.5" r="2.5" />
          </svg>
          <span className="trust-label">
            Γρήγορη
            <br />
            Αποστολή
          </span>
        </div>
        <div className="trust-item">
          <svg viewBox="0 0 24 24">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          <span className="trust-label">
            Εγγύηση
            <br />
            Γνησιότητας
          </span>
        </div>
      </div>

      <div className="deals-section">
        <div className="deals-header">
          <span className="deals-label">ΠΡΟΣΦΟΡΕΣ &amp; ΝΕΕΣ ΑΦΙΞΕΙΣ</span>
          <span className="deals-counter">
            <span>1</span>/4
          </span>
        </div>
        <div className="deals-track-wrap">
          <div className="deals-track">
            <div className="deal-card deal-card--promo" onClick={() => goToShopFilter("Bee Keeper")}>
              <div className="deal-card-inner">
                <div className="deal-tag">ΕΚΠΤΩΣΗ 15%</div>
                <div className="deal-brand">BEE KEEPER</div>
                <div className="deal-title">
                  Επαγγελματικά
                  <br />
                  Ψαλίδια
                </div>
                <div className="deal-sub">Ιαπωνικός χάλυβας VG-10</div>
                <div className="deal-price-wrap">
                  <span className="deal-from">από</span>
                  <span className="deal-price">186€</span>
                  <span className="deal-was">220€</span>
                </div>
                <div className="deal-cta">ΔΕΙΤΕ ΤΗ ΣΕΙΡΑ →</div>
              </div>
              <div className="deal-deco-slash" />
              <div className="deal-deco-num">01</div>
            </div>

            <div className="deal-card deal-card--new" onClick={() => openProduct(4)}>
              <div className="deal-card-inner">
                <div className="deal-tag deal-tag--new">NEW ARRIVAL</div>
                <div className="deal-brand">MIZUTANI</div>
                <div className="deal-title">
                  Acro DLC
                  <br />
                  Scissors
                </div>
                <div className="deal-sub">Diamond-like carbon coating</div>
                <div className="deal-price-wrap">
                  <span className="deal-from">τιμή</span>
                  <span className="deal-price">480€</span>
                </div>
                <div className="deal-cta">ΑΝΑΚΑΛΥΨΤΕ →</div>
              </div>
              <div className="deal-deco-slash" />
              <div className="deal-deco-num">02</div>
            </div>

            <div className="deal-card deal-card--ship" onClick={() => nav("shop")}>
              <div className="deal-card-inner">
                <div className="deal-tag deal-tag--ship">ΔΩΡΕΑΝ ΑΠΟΣΤΟΛΗ</div>
                <div className="deal-brand">LIOKAFTOS SHOP</div>
                <div className="deal-title">
                  Πάνω από
                  <br />
                  80€
                </div>
                <div className="deal-sub">Για όλη την Ελλάδα</div>
                <div className="deal-price-wrap">
                  <span style={{ fontSize: "11px", letterSpacing: "1px" }} className="deal-from">
                    ΠΑΡΑΓΓΕΙΛΕ ΤΩΡΑ
                  </span>
                </div>
                <div className="deal-cta">ΑΓΟΡΑ ΤΩΡΑ →</div>
              </div>
              <div className="deal-deco-slash" />
              <div className="deal-deco-num">03</div>
            </div>

            <div className="deal-card deal-card--bundle" onClick={() => goToShopFilter("Poppin Yang")}>
              <div className="deal-card-inner">
                <div className="deal-tag deal-tag--bundle">BUNDLE DEAL</div>
                <div className="deal-brand">POPPIN YANG</div>
                <div className="deal-title">
                  Clay + Pomade
                  <br />
                  + Spray
                </div>
                <div className="deal-sub">Πλήρες styling kit</div>
                <div className="deal-price-wrap">
                  <span className="deal-from">από</span>
                  <span className="deal-price">42€</span>
                  <span className="deal-was">50€</span>
                </div>
                <div className="deal-cta">ΔΕΙΤΕ ΤΟ KIT →</div>
              </div>
              <div className="deal-deco-slash" />
              <div className="deal-deco-num">04</div>
            </div>
          </div>
        </div>
        <div className="deals-dots">
          <div className="d-dot on" />
          <div className="d-dot" />
          <div className="d-dot" />
          <div className="d-dot" />
        </div>
        <div className="deals-swipe-hint">← σύρε για περισσότερες →</div>
      </div>

      <div className="cat-tiles">
        <div className="cat-tile" onClick={() => goToShopFilter("Ψαλίδια")}>
          <div className="cat-tile-icon">
            <svg fill="none" height="28" stroke="var(--orange)" strokeWidth="1.5" viewBox="0 0 24 24" width="28">
              <circle cx="6" cy="6" r="3" />
              <circle cx="6" cy="18" r="3" />
              <line x1="20" x2="8.12" y1="4" y2="15.88" />
              <line x1="14.47" x2="20" y1="14.48" y2="20" />
              <line x1="8.12" x2="12" y1="8.12" y2="12" />
            </svg>
          </div>
          <span className="cat-tile-label">Ψαλίδια</span>
          <span className="cat-tile-sub">Bee Keeper · Mizutani</span>
        </div>
        <div className="cat-tile" onClick={() => goToShopFilter("Styling")}>
          <div className="cat-tile-icon">
            <svg fill="none" height="28" stroke="var(--orange)" strokeWidth="1.5" viewBox="0 0 24 24" width="28">
              <path d="M12 2a5 5 0 015 5c0 3.5-5 11-5 11S7 10.5 7 7a5 5 0 015-5z" />
              <circle cx="12" cy="7" r="2" />
            </svg>
          </div>
          <span className="cat-tile-label">Styling</span>
          <span className="cat-tile-sub">Clay · Pomade · Spray</span>
        </div>
        <div className="cat-tile" onClick={() => goToShopFilter("Περιποίηση")}>
          <div className="cat-tile-icon">
            <svg fill="none" height="28" stroke="var(--orange)" strokeWidth="1.5" viewBox="0 0 24 24" width="28">
              <path d="M12 22a7 7 0 007-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 007 7z" />
            </svg>
          </div>
          <span className="cat-tile-label">Περιποίηση</span>
          <span className="cat-tile-sub">Shampoo · Beard oil</span>
        </div>
        <div className="cat-tile" onClick={() => goToShopFilter("Αξεσουάρ")}>
          <div className="cat-tile-icon">
            <svg fill="none" height="28" stroke="var(--orange)" strokeWidth="1.5" viewBox="0 0 24 24" width="28">
              <rect height="14" rx="2" width="20" x="2" y="7" />
              <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
              <line x1="12" x2="12" y1="12" y2="16" />
              <line x1="10" x2="14" y1="14" y2="14" />
            </svg>
          </div>
          <span className="cat-tile-label">Αξεσουάρ</span>
          <span className="cat-tile-sub">Cape · Brush · Case</span>
        </div>
      </div>

      <div className="sec-head">
        <div className="sec-title">FEATURED</div>
        <div className="sec-link" onClick={() => nav("shop")}>
          ΔΕΣ ΟΛΑ →
        </div>
      </div>
      <div className="pgrid">
        {FEATURED_PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="brand-editorial" id="brand-section">
        <div>
          <div className="be-label">Ψαλίδια Υψηλής Ποιότητας</div>
          <div className="be-name">BEE KEEPER</div>
        </div>
        <img alt="Studio" className="be-img" src={INTERIOR_IMAGE} />
        <p className="be-desc">
          Χειροποίητα ψαλίδια από ιαπωνικής προέλευσης χάλυβα. Κάθε ψαλίδι Bee Keeper είναι
          δοκιμασμένο από επαγγελματίες barbers για τέλειο cutting και texturizing.
        </p>
        <button className="btn btn-orange-outline" onClick={() => goToShopFilter("Bee Keeper")} type="button">
          ΔΕΣ ΤΗ ΣΕΙΡΑ
        </button>
      </div>
    </>
  );
}
