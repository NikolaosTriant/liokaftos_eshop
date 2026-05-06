"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { useCart } from "../../context/CartContext";
import { useNav } from "../../context/NavContext";
import { PRODUCT_IMAGES, PRODUCTS } from "../../lib/products";

export function ProductView() {
  const { selectedProductId, nav, toggleCart } = useNav();
  const { addToCart, itemCount } = useCart();
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const [currentQty, setCurrentQty] = useState(1);
  const product = useMemo(
    () => PRODUCTS.find((entry) => entry.id === selectedProductId) ?? PRODUCTS[0],
    [selectedProductId],
  );
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const image = PRODUCT_IMAGES[product.id as keyof typeof PRODUCT_IMAGES];

  useEffect(() => {
    setCurrentQty(1);
    setSelectedVariant(product.variants[0]);
    window.scrollTo(0, 0);
  }, [product]);

  useEffect(() => {
    const handleScroll = () => {
      if (!stickyRef.current) {
        return;
      }

      stickyRef.current.dataset.scrolled = window.scrollY > 16 ? "true" : "false";
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <div className="mini-hdr">
        <button
          className="mini-hdr-back"
          onClick={() => nav("shop")}
          type="button"
        >
          <svg fill="none" stroke="currentColor" strokeWidth="2"
               viewBox="0 0 24 24" width="16" height="16">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          ΠΙΣΩ
        </button>
        <button
          className="mini-hdr-logo"
          onClick={() => nav("home")}
          type="button"
        >
          <img src="/Logo_Mark.png" alt="mark"
               style={{ height: "28px", width: "auto" }} />
          <img src="/LIOKAFTOS.png" alt="LIOKAFTOS"
               style={{ height: "13px", width: "auto" }} />
        </button>
        <button
          className="mini-hdr-cart"
          onClick={toggleCart}
          type="button"
        >
          🛒
          {itemCount > 0 && (
            <span className="cart-badge">{itemCount}</span>
          )}
        </button>
      </div>

      <div className="pd-layout">
        <div className="pd-col-image">
          <div className="pd-carousel-wrap">
            <div className="pd-carousel-slide">
              <img alt={product.name} src={image} />
            </div>
            <div className="pd-dots">
              <div className="pd-dot on" />
              <div className="pd-dot" />
              <div className="pd-dot" />
            </div>
          </div>
        </div>

        <div className="pd-col-info">
          <div className="pd-body">
            <div className="pd-brand-label">{product.brand}</div>
            <div className="pd-name">{product.name}</div>
            <div className="pd-sub">{product.sub}</div>
            <div className="pd-price">{product.price}€</div>
            <div className="pd-divider" />
            <p className="pd-desc">{product.desc}</p>

            <div className="pd-specs">
              {product.specs.map(([key, value]) => (
                <div className="pd-spec" key={key}>
                  <span className="pd-spec-key">{key}</span>
                  <span className="pd-spec-val">{value}</span>
                </div>
              ))}
            </div>

            {product.variants.length > 1 ? (
              <>
                <div className="pd-var-label">ΕΠΙΛΟΓΗ</div>
                <div className="pd-variants">
                  {product.variants.map((variant) => (
                    <button
                      className={`pd-var ${variant === selectedVariant ? "on" : ""}`}
                      key={variant}
                      onClick={() => setSelectedVariant(variant)}
                      type="button"
                    >
                      {variant}
                    </button>
                  ))}
                </div>
              </>
            ) : null}
          </div>

          <div className="pd-sticky" ref={stickyRef}>
            <div className="pd-trust-line">
              <span className="pd-trust-stars">★★★★★</span>
              <span>Αυθεντικό επαγγελματικό εργαλείο · Δωρεάν αποστολή άνω των 80€</span>
            </div>
            <div className="pd-qty">
              <button
                className="pd-qty-btn"
                onClick={() => setCurrentQty((prev) => Math.max(1, prev - 1))}
                type="button"
              >
                −
              </button>
              <span className="pd-qty-val">{currentQty}</span>
              <button className="pd-qty-btn" onClick={() => setCurrentQty((prev) => prev + 1)} type="button">
                +
              </button>
            </div>
            <button
              className="btn btn-primary"
              onClick={() =>
                addToCart(
                  product,
                  currentQty,
                  product.variants.length > 1 ? selectedVariant : undefined,
                )
              }
              style={{ flex: 1 }}
              type="button"
            >
              ΠΡΟΣΘΗΚΗ ΣΤΟ ΚΑΛΑΘΙ
            </button>
          </div>
        </div>
      </div>
      <div style={{ height: "20px" }} />
    </>
  );
}
