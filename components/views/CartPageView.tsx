"use client";

import { useCart } from "../../context/CartContext";
import { PRODUCT_IMAGES } from "../../lib/products";
import { useNav } from "../../context/NavContext";

export function CartPageView() {
  const { cart, decrementQty, incrementQty, removeItem, subtotal, shipping, itemCount } = useCart();
  const { nav, toggleCart } = useNav();

  const miniHdr = (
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
  );

  if (!cart.length) {
    return (
      <>
        {miniHdr}
        <div className="cp-head">
          <h1 className="cp-title">Καλάθι Αγορών</h1>
        </div>

        <div className="cp-body">
          <div className="cp-empty">
            <div style={{ fontSize: "40px", opacity: 0.2 }}>&#128722;</div>
            <div
              style={{
                fontFamily: "var(--fn-d)",
                fontSize: "14px",
                fontWeight: 800,
                textTransform: "uppercase",
                color: "var(--txt2)",
              }}
            >
              Το καλάθι είναι άδειο
            </div>
            <button className="btn btn-primary" onClick={() => nav("shop")} type="button">
              ΑΓΟΡΑΣΤΕ ΤΩΡΑ
            </button>
          </div>
        </div>
      </>
    );
  }

  const total = subtotal + shipping;

  return (
    <>
      {miniHdr}
      <div className="cp-head">
        <h1 className="cp-title">Καλάθι Αγορών</h1>
      </div>

      <div className="cp-body">
        {cart.map((item) => (
          <div className="cp-item" key={`${item.id}-${item.selectedVariant ?? "default"}`}>
            <div className="cp-item-img">
              <img alt={item.name} src={PRODUCT_IMAGES[item.id as keyof typeof PRODUCT_IMAGES]} />
            </div>
            <div className="cp-item-info">
              <div className="cp-item-brand">{item.brand}</div>
              <div className="cp-item-name">{item.name}</div>
              <div className="cp-item-bottom">
                <div className="cp-item-price">{item.price * item.qty}€</div>
                <div className="cp-item-qty">
                  <button onClick={() => decrementQty(item.id, item.selectedVariant)} type="button">
                    −
                  </button>
                  <span>{item.qty}</span>
                  <button onClick={() => incrementQty(item.id, item.selectedVariant)} type="button">
                    +
                  </button>
                </div>
              </div>
              <div
                className="cp-item-remove"
                onClick={() => removeItem(item.id, item.selectedVariant)}
                onKeyDown={() => undefined}
                role="button"
                tabIndex={0}
              >
                Αφαίρεση
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="cp-summary">
        <div className="cp-summary-inner">
          <div className="cp-row">
            <span>Υποσύνολο</span>
            <span>{subtotal}€</span>
          </div>
          <div className="cp-row">
            <span>Αποστολή</span>
            <span>{shipping === 0 ? "Δωρεάν" : `${shipping}€`}</span>
          </div>
          <div className="cp-row cp-row--total">
            <span>ΣΥΝΟΛΟ</span>
            <span style={{ color: "var(--orange)" }}>{total}€</span>
          </div>
          <div className="cp-ship-note">
            🚚 Δωρεάν αποστολή για παραγγελίες άνω των <strong>80€</strong>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => nav("checkout")}
            style={{ width: "100%", marginTop: "16px" }}
            type="button"
          >
            ΠΡΟΧΩΡΗΣΤΕ ΣΤΗΝ ΠΛΗΡΩΜΗ →
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => nav("shop")}
            style={{ width: "100%", marginTop: "8px" }}
            type="button"
          >
            ΣΥΝΕΧΕΙΑ ΑΓΟΡΩΝ
          </button>
        </div>
      </div>

      <div className="cp-sticky-bar">
        <div className="cp-sticky-count">
          {itemCount} αντικείμενα
        </div>
        <div className="cp-sticky-total">{total}€</div>
        <button className="cp-sticky-cta" onClick={() => nav("checkout")} type="button">
          ΟΛΟΚΛΗΡΩΣΗ →
        </button>
      </div>
    </>
  );
}
