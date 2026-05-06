"use client";

import { useEffect, useRef, useState } from "react";

import { useCart } from "../../context/CartContext";
import { useNav } from "../../context/NavContext";

export function AddToCartToast() {
  const { lastAdded, lastAddedProduct } = useCart();
  const { toggleCart } = useNav();
  const [visible, setVisible] = useState(false);
  const [barAnimating, setBarAnimating] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!lastAdded) {
      return;
    }

    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }

    setBarAnimating(false);
    setVisible(true);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setBarAnimating(true);
      });
    });

    toastTimerRef.current = setTimeout(() => {
      setVisible(false);
    }, 3200);

    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, [lastAdded]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  if (!visible || !lastAddedProduct) {
    return null;
  }

  return (
    <div id="cart-toast" className={`atc-popup${visible ? " visible" : ""}`}>
      <div className="toast-inner">
        <div className="toast-icon">✓</div>
        <div className="toast-text">
          <span className="toast-label">ΠΡΟΣΤΕΘΗΚΕ ΣΤΟ ΚΑΛΑΘΙ</span>
          <span className="toast-product" id="toast-product-name">
            {lastAddedProduct.name}
          </span>
        </div>
        <button
          className="toast-cta"
          onClick={() => {
            setVisible(false);
            toggleCart();
          }}
        >
          ΚΑΛΑΘΙ →
        </button>
      </div>
      <div
        className={`toast-bar atc-popup-bar${barAnimating ? " animating" : ""}`}
        id="toast-bar"
      />
    </div>
  );
}
