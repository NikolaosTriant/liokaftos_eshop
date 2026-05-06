"use client";

import { PRODUCT_IMAGES } from "../../lib/products";
import { Button } from "../shared/Button";
import { useCart } from "../../context/CartContext";
import { useNav } from "../../context/NavContext";

export function CartDrawer() {
  const { cart, removeItem, total } = useCart();
  const { isCartOpen, nav, toggleCart } = useNav();

  return (
    <div className={`cart-ov ${isCartOpen ? "open" : ""}`}>
      <button className="cart-bd" onClick={toggleCart} type="button" />
      <aside className="cart-drw">
        <div className="cart-hd">
          <span className="cart-hd-title">Καλάθι Αγορών</span>
          <button className="cart-x" onClick={toggleCart} type="button">
            ✕
          </button>
        </div>

        <div className="cart-list">
          {cart.length === 0 ? (
            <div className="cart-empty-msg">
              <div className="cart-empty-icon">
                <svg fill="none" height="48" stroke="var(--txt)" strokeWidth="1.2" viewBox="0 0 24 24" width="48">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" x2="21" y1="6" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
              </div>
              <span className="cart-empty-lbl">Το καλάθι σας είναι άδειο</span>
              <button
                className="btn btn-primary"
                onClick={() => {
                  toggleCart();
                  nav("shop");
                }}
                type="button"
              >
                ΑΓΟΡΑΣΤΕ ΤΩΡΑ
              </button>
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div className="ci" key={`${item.id}-${item.selectedVariant ?? "default"}`}>
                  <div className="ci-img">
                    <img alt={item.name} src={PRODUCT_IMAGES[item.id as keyof typeof PRODUCT_IMAGES]} />
                  </div>
                  <div className="ci-info">
                    <div className="ci-name">{item.name}</div>
                    <div className="ci-qty">
                      {item.brand} · x{item.qty}
                    </div>
                    <div className="ci-price">{item.price * item.qty}€</div>
                    <div className="ci-rm" onClick={() => removeItem(item.id, item.selectedVariant)}>
                      Αφαίρεση
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        <div className="cart-ft">
          <div className="cart-total-row">
            <span className="cart-total-lbl">Σύνολο</span>
            <span className="cart-total-val">{total}€</span>
          </div>
          <div className="flex flex-col gap-2">
            <Button
              onClick={() => {
                toggleCart();
                nav("cart-page");
              }}
              variant="orange-outline"
            >
              Δείτε το καλάθι
            </Button>
            <Button
              onClick={() => {
                toggleCart();
                nav("checkout");
              }}
            >
              Ολοκλήρωση
            </Button>
          </div>
        </div>
      </aside>
    </div>
  );
}
