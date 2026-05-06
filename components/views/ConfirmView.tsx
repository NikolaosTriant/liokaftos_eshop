"use client";

import { useEffect, useState } from "react";

import { useCart } from "../../context/CartContext";
import { useNav } from "../../context/NavContext";

export function ConfirmView() {
  const { clearCart, subtotal, shipping } = useCart();
  const { nav } = useNav();
  const [confirmedTotal, setConfirmedTotal] = useState(0);

  useEffect(() => {
    setConfirmedTotal(subtotal + shipping);
    clearCart();
  }, [clearCart, shipping, subtotal]);

  return (
    <div
      style={{
        padding: "40px 24px",
        textAlign: "center",
        minHeight: "70dvh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "16px",
      }}
    >
      <div className="confirm-icon">
        <svg fill="none" height="48" stroke="var(--orange)" strokeWidth="1.5" viewBox="0 0 24 24" width="48">
          <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      </div>
      <div
        style={{
          fontFamily: "var(--fn-d)",
          fontSize: "28px",
          fontWeight: 800,
          textTransform: "uppercase",
          letterSpacing: "-0.5px",
        }}
      >
        Η παραγγελία
        <br />
        σας καταχωρήθηκε!
      </div>
      <div
        style={{
          fontSize: "11px",
          fontWeight: 700,
          letterSpacing: "2px",
          textTransform: "uppercase",
          color: "var(--orange)",
        }}
      >
        #LKF-2025-0847
      </div>
      <p
        style={{
          fontSize: "13px",
          color: "var(--txt2)",
          lineHeight: 1.7,
          maxWidth: "280px",
        }}
      >
        Θα λάβετε email επιβεβαίωσης σύντομα. Η αποστολή γίνεται εντός 1–3 εργάσιμων ημερών.
      </p>
      <div className="confirm-detail-card">
        <div className="confirm-detail-row">
          <span>Αποστολή σε</span>
          <span>Αθήνα, 10434</span>
        </div>
        <div className="confirm-detail-row">
          <span>Εκτιμώμενη παράδοση</span>
          <span>2–3 Ιουν</span>
        </div>
        <div className="confirm-detail-row">
          <span>Σύνολο</span>
          <span style={{ color: "var(--orange)", fontWeight: 800 }}>{confirmedTotal}€</span>
        </div>
      </div>
      <button
        className="btn btn-primary"
        onClick={() => nav("shop")}
        style={{ width: "100%", marginTop: "8px" }}
        type="button"
      >
        ΣΥΝΕΧΕΙΑ ΑΓΟΡΩΝ
      </button>
      <button
        className="btn btn-orange-outline"
        onClick={() => nav("tracking")}
        style={{ width: "100%", marginTop: "4px" }}
        type="button"
      >
        ΠΑΡΑΚΟΛΟΥΘΗΣΗ ΠΑΡΑΓΓΕΛΙΑΣ
      </button>
    </div>
  );
}
