"use client";

import { useMemo, useState } from "react";

import { useCart } from "../../context/CartContext";
import { PRODUCT_IMAGES } from "../../lib/products";
import { useNav } from "../../context/NavContext";

type PaymentTab = "card" | "bank" | "cod";

function fmtCard(value: string) {
  return value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();
}

function fmtExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);

  if (digits.length <= 2) {
    return digits;
  }

  return `${digits.slice(0, 2)} / ${digits.slice(2)}`;
}

export function CheckoutView() {
  const { cart, subtotal, itemCount } = useCart();
  const { nav, toggleCart } = useNav();
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [promo, setPromo] = useState("");
  const [promoState, setPromoState] = useState<null | { kind: "ok" | "err"; text: string }>(null);
  const [newsletterOn, setNewsletterOn] = useState(false);
  const [saveCardOn, setSaveCardOn] = useState(false);
  const [diffAddressOn, setDiffAddressOn] = useState(false);
  const [paymentTab, setPaymentTab] = useState<PaymentTab>("card");
  const [shipCost, setShipCost] = useState(3.5);
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");

  const computedShipping = useMemo(() => {
    if (subtotal >= 80 || shipCost === 0) {
      return 0;
    }

    return shipCost;
  }, [shipCost, subtotal]);

  const total = subtotal + computedShipping;

  const handlePromo = () => {
    if (promo.trim().toUpperCase() === "LIOKAFTOS10") {
      setPromoState({ kind: "ok", text: "Ο κωδικός εφαρμόστηκε επιτυχώς." });
      return;
    }

    setPromoState({ kind: "err", text: "Μη έγκυρος κωδικός έκπτωσης." });
  };

  return (
    <div id="view-checkout">
      <div className="mini-hdr">
        <button
          className="mini-hdr-back"
          onClick={() => nav("cart-page")}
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

      <div className="chk-brand-stamp">
        <img alt="LIOKAFTOS" className="chk-brand-mark" src="/Logo_Mark.png" />
        <div className="chk-brand-wordmarks">
          <img alt="LIOKAFTOS" src="/LIOKAFTOS.png" />
          <img alt="HAIR STUDIO" src="/HAIR_STUDIO.png" />
        </div>
        <div className="chk-brand-divider" />
      </div>

      <div className="chk-order-bar" onClick={() => setSummaryOpen((prev) => !prev)}>
        <div className="chk-order-bar-left">
          <svg fill="none" height="16" stroke="var(--orange)" strokeWidth="1.8" viewBox="0 0 24 24" width="16">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" x2="21" y1="6" y2="6" />
            <path d="M16 10a4 4 0 01-8 0" />
          </svg>
          <span>Περίληψη παραγγελίας</span>
          <svg
            className={`chk-summary-arrow ${summaryOpen ? "is-open" : ""}`}
            fill="none"
            height="14"
            stroke="var(--orange)"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
            width="14"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
        <span className="chk-order-bar-total">{total}€</span>
      </div>

      {summaryOpen ? (
        <div className="chk-summary-panel">
          <div>
            {cart.map((item) => (
              <div className="chk-sum-item" key={`${item.id}-${item.selectedVariant ?? "default"}`}>
                <div className="chk-sum-thumb">
                  <img alt={item.name} src={PRODUCT_IMAGES[item.id as keyof typeof PRODUCT_IMAGES]} />
                  <div className="chk-sum-qty-badge">{item.qty}</div>
                </div>
                <div className="chk-sum-info">
                  <div className="chk-sum-name">{item.name}</div>
                  {item.selectedVariant ? <div className="chk-sum-variant">{item.selectedVariant}</div> : null}
                </div>
                <div className="chk-sum-price">{item.price * item.qty}€</div>
              </div>
            ))}
          </div>
          <div className="chk-summary-rows">
            <div className="chk-sum-row">
              <span>Υποσύνολο</span>
              <span>{subtotal}€</span>
            </div>
            <div className="chk-sum-row">
              <span>Αποστολή</span>
              <span>{computedShipping === 0 ? "Δωρεάν" : `${computedShipping}€`}</span>
            </div>
            <div className="chk-sum-row chk-sum-row--total">
              <span>ΣΥΝΟΛΟ</span>
              <span>{total}€</span>
            </div>
          </div>
          <div className="chk-promo-row">
            <input
              className="chk-input chk-input--promo"
              onChange={(event) => setPromo(event.target.value)}
              placeholder="Κωδικός έκπτωσης"
              value={promo}
            />
            <button className="btn btn-orange-outline chk-promo-btn" onClick={handlePromo} type="button">
              ΕΦΑΡΜΟΓΗ
            </button>
          </div>
          {promoState ? <div className={`chk-promo-msg chk-promo-msg--${promoState.kind}`}>{promoState.text}</div> : null}
        </div>
      ) : null}

      <div className="chk-checkout-inner">
        <div className="chk-section-card">
          <div className="chk-blk-title">
            ΕΠΙΚΟΙΝΩΝΙΑ
            <span className="chk-login-link">ΕΧΕΤΕ ΛΟΓΑΡΙΑΣΜΟ; ΣΥΝΔΕΘΕΙΤΕ</span>
          </div>
          <div className="chk-field">
            <label className="chk-field-label" htmlFor="chk-email">
              ΔΙΕΥΘΥΝΣΗ EMAIL <span className="chk-required">*</span>
            </label>
            <input className="chk-input" id="chk-email" placeholder="ΔΙΕΥΘΥΝΣΗ EMAIL" type="email" />
          </div>
          <label className="chk-checkbox-row" onClick={() => setNewsletterOn((prev) => !prev)}>
            <div className={`chk-checkbox ${newsletterOn ? "on" : ""}`} />
            <span>Θέλω να λαμβάνω ειδοποιήσεις για νέα προϊόντα και προσφορές</span>
          </label>
        </div>

        <div className="chk-section-card">
          <div className="chk-blk-title">ΣΤΟΙΧΕΙΑ ΠΑΡΑΔΟΣΗΣ</div>
          <div className="chk-field-row">
            <div className="chk-field">
              <label className="chk-field-label">
                ΟΝΟΜΑ <span className="chk-required">*</span>
              </label>
              <input className="chk-input" placeholder="ΟΝΟΜΑ" />
            </div>
            <div className="chk-field">
              <label className="chk-field-label">
                ΕΠΩΝΥΜΟ <span className="chk-required">*</span>
              </label>
              <input className="chk-input" placeholder="ΕΠΩΝΥΜΟ" />
            </div>
          </div>
          <div className="chk-field">
            <label className="chk-field-label">
              ΟΔΟΣ ΚΑΙ ΑΡΙΘΜΟΣ <span className="chk-required">*</span>
            </label>
            <input className="chk-input" placeholder="ΟΔΟΣ ΚΑΙ ΑΡΙΘΜΟΣ" />
          </div>
          <div className="chk-field">
            <label className="chk-field-label">ΔΙΑΜΕΡΙΣΜΑ / ΟΡΟΦΟΣ</label>
            <input className="chk-input" placeholder="ΔΙΑΜΕΡΙΣΜΑ / ΟΡΟΦΟΣ (ΠΡΟΑΙΡΕΤΙΚΟ)" />
          </div>
          <div className="chk-field-row chk-field-row--32">
            <div className="chk-field">
              <label className="chk-field-label">
                ΠΟΛΗ <span className="chk-required">*</span>
              </label>
              <input className="chk-input" placeholder="ΠΟΛΗ" />
            </div>
            <div className="chk-field">
              <label className="chk-field-label">
                ΤΚ <span className="chk-required">*</span>
              </label>
              <input className="chk-input" placeholder="ΤΚ" />
            </div>
          </div>
          <div className="chk-field">
            <label className="chk-field-label">
              ΝΟΜΟΣ / ΠΕΡΙΟΧΗ <span className="chk-required">*</span>
            </label>
            <div className="chk-select-wrap">
              <select className="chk-input chk-select" defaultValue="">
                <option value="">ΝΟΜΟΣ / ΠΕΡΙΟΧΗ</option>
                <option>Αττική</option>
                <option>Θεσσαλονίκη</option>
                <option>Πάτρα</option>
                <option>Ηράκλειο</option>
                <option>Λάρισα</option>
                <option>Άλλο</option>
              </select>
            </div>
          </div>
          <div className="chk-field">
            <label className="chk-field-label">
              ΤΗΛΕΦΩΝΟ <span className="chk-required">*</span>
            </label>
            <input className="chk-input" placeholder="ΤΗΛΕΦΩΝΟ" type="tel" />
          </div>
          <label className="chk-checkbox-row chk-checkbox-row--mt" onClick={() => setDiffAddressOn((prev) => !prev)}>
            <div className={`chk-checkbox ${diffAddressOn ? "on" : ""}`} />
            <span>ΑΠΟΣΤΟΛΗ ΣΕ ΔΙΑΦΟΡΕΤΙΚΗ ΔΙΕΥΘΥΝΣΗ;</span>
          </label>

          {diffAddressOn ? (
            <div className="chk-diff-addr-fields">
              <div className="chk-field-row">
                <div className="chk-field">
                  <label className="chk-field-label">
                    ΟΝΟΜΑ ΠΑΡΑΛΗΠΤΗ <span className="chk-required">*</span>
                  </label>
                  <input className="chk-input" placeholder="ΟΝΟΜΑ" />
                </div>
                <div className="chk-field">
                  <label className="chk-field-label">
                    ΕΠΩΝΥΜΟ ΠΑΡΑΛΗΠΤΗ <span className="chk-required">*</span>
                  </label>
                  <input className="chk-input" placeholder="ΕΠΩΝΥΜΟ" />
                </div>
              </div>
              <div className="chk-field">
                <label className="chk-field-label">
                  ΟΔΟΣ ΚΑΙ ΑΡΙΘΜΟΣ <span className="chk-required">*</span>
                </label>
                <input className="chk-input" placeholder="ΟΔΟΣ ΚΑΙ ΑΡΙΘΜΟΣ" />
              </div>
              <div className="chk-field-row chk-field-row--32">
                <div className="chk-field">
                  <label className="chk-field-label">
                    ΠΟΛΗ <span className="chk-required">*</span>
                  </label>
                  <input className="chk-input" placeholder="ΠΟΛΗ" />
                </div>
                <div className="chk-field">
                  <label className="chk-field-label">
                    ΤΚ <span className="chk-required">*</span>
                  </label>
                  <input className="chk-input" placeholder="ΤΚ" />
                </div>
              </div>
            </div>
          ) : null}
        </div>

        <div className="chk-section-card">
          <div className="chk-blk-title">
            ΣΧΟΛΙΑ ΠΑΡΑΓΓΕΛΙΑΣ <span className="chk-optional-note">(ΠΡΟΑΙΡΕΤΙΚΟ)</span>
          </div>
          <div className="chk-field chk-field--flush">
            <label className="chk-field-label">ΣΗΜΕΙΩΣΕΙΣ ΠΑΡΑΔΟΣΗΣ</label>
            <textarea
              className="chk-input chk-textarea"
              placeholder="ΣΗΜΕΙΩΣΕΙΣ ΣΧΕΤΙΚΑ ΜΕ ΤΗΝ ΠΑΡΑΓΓΕΛΙΑ ΣΑΣ, Π.Χ. ΕΙΔΙΚΕΣ ΟΔΗΓΙΕΣ ΠΑΡΑΔΟΣΗΣ."
            />
          </div>
        </div>

        <div className="chk-section-card">
          <div className="chk-blk-title">ΤΡΟΠΟΣ ΑΠΟΣΤΟΛΗΣ</div>
          <div className="chk-ship-options">
            <label className={`chk-ship-opt ${shipCost === 3.5 ? "chk-ship-opt--selected" : ""}`} onClick={() => setShipCost(3.5)}>
              <input checked={shipCost === 3.5} name="ship" readOnly type="radio" />
              <div className={`chk-ship-radio ${shipCost === 3.5 ? "chk-ship-radio--on" : ""}`} />
              <div className="chk-ship-info">
                <span className="chk-ship-name">Courier — ACS / Speedex</span>
                <span className="chk-ship-eta">1–3 εργάσιμες ημέρες</span>
              </div>
              <span className="chk-ship-price">{subtotal >= 80 ? "Δωρεάν" : "3.50€"}</span>
            </label>
            <label className={`chk-ship-opt ${shipCost === 0 ? "chk-ship-opt--selected" : ""}`} onClick={() => setShipCost(0)}>
              <input checked={shipCost === 0} name="ship" readOnly type="radio" />
              <div className={`chk-ship-radio ${shipCost === 0 ? "chk-ship-radio--on" : ""}`} />
              <div className="chk-ship-info">
                <span className="chk-ship-name">Παραλαβή από το Studio</span>
                <span className="chk-ship-eta">Χαϊδάρι, Αττική — Δωρεάν</span>
              </div>
              <span className="chk-ship-price chk-ship-price--free">ΔΩΡΕΑΝ</span>
            </label>
          </div>
        </div>

        <div className="chk-section-card">
          <div className="chk-blk-title">
            ΤΡΟΠΟΣ ΠΛΗΡΩΜΗΣ
            <span className="chk-card-icons">
              <span className="chk-card-icon" title="Visa">
                VISA
              </span>
              <span className="chk-card-icon chk-card-icon--mc" title="Mastercard">
                MC
              </span>
              <span className="chk-card-icon" title="Amex">
                AMEX
              </span>
            </span>
          </div>
          <div className="chk-pay-methods">
            <button
              className={`chk-pay-tab ${paymentTab === "card" ? "chk-pay-tab--active" : ""}`}
              onClick={() => setPaymentTab("card")}
              type="button"
            >
              ΚΑΡΤΑ
            </button>
            <button
              className={`chk-pay-tab ${paymentTab === "bank" ? "chk-pay-tab--active" : ""}`}
              onClick={() => setPaymentTab("bank")}
              type="button"
            >
              ΤΡΑΠΕΖΑ
            </button>
            <button
              className={`chk-pay-tab ${paymentTab === "cod" ? "chk-pay-tab--active" : ""}`}
              onClick={() => setPaymentTab("cod")}
              type="button"
            >
              ΑΝΤΙΚΑΤΑΒΟΛΗ
            </button>
          </div>

          {paymentTab === "card" ? (
            <div>
              <div className="chk-field">
                <label className="chk-field-label">
                  ΑΡΙΘΜΟΣ ΚΑΡΤΑΣ <span className="chk-required">*</span>
                </label>
                <div className="chk-card-input-wrap">
                  <input
                    className="chk-input"
                    maxLength={19}
                    onChange={(event) => setCardNumber(fmtCard(event.target.value))}
                    placeholder="•••• •••• •••• ••••"
                    value={cardNumber}
                  />
                  <svg className="chk-card-lock" fill="none" height="14" stroke="var(--txt3)" strokeWidth="1.8" viewBox="0 0 24 24" width="14">
                    <rect height="11" rx="2" width="18" x="3" y="11" />
                    <path d="M7 11V7a5 5 0 0110 0v4" />
                  </svg>
                </div>
              </div>
              <div className="chk-field-row">
                <div className="chk-field">
                  <label className="chk-field-label">
                    ΛΗΞΗ <span className="chk-required">*</span>
                  </label>
                  <input
                    className="chk-input"
                    maxLength={7}
                    onChange={(event) => setCardExpiry(fmtExpiry(event.target.value))}
                    placeholder="MM / ΥΥ"
                    value={cardExpiry}
                  />
                </div>
                <div className="chk-field">
                  <label className="chk-field-label">
                    ΚΩΔΙΚΟΣ ΚΑΡΤΑΣ (CVV) <span className="chk-required">*</span>
                  </label>
                  <input className="chk-input" maxLength={4} placeholder="CVV" type="password" />
                </div>
              </div>
              <label className="chk-checkbox-row chk-checkbox-row--small-top" onClick={() => setSaveCardOn((prev) => !prev)}>
                <div className={`chk-checkbox ${saveCardOn ? "on" : ""}`} />
                <span>ΑΠΟΘΗΚΕΥΣΗ ΣΤΟΝ ΛΟΓΑΡΙΑΣΜΟ ΜΟΥ</span>
              </label>
            </div>
          ) : null}

          {paymentTab === "bank" ? (
            <div className="chk-bank-info">
              <div className="chk-bank-row">
                <span>Τράπεζα</span>
                <span>Εθνική Τράπεζα</span>
              </div>
              <div className="chk-bank-row">
                <span>Δικαιούχος</span>
                <span>LIOKAFTOS STUDIO</span>
              </div>
              <div className="chk-bank-row">
                <span>IBAN</span>
                <span className="chk-bank-iban">GR00 0000 0000 0000 0000 0000 000</span>
              </div>
              <div className="chk-bank-row">
                <span>Αιτιολογία</span>
                <span className="chk-bank-accent">Αριθμός παραγγελίας</span>
              </div>
            </div>
          ) : null}

          {paymentTab === "cod" ? (
            <div className="chk-bank-info">
              <p className="chk-cod-note">
                Πληρωμή κατά την παράδοση μέσω courier. Επιπλέον χρέωση <strong>+2€</strong> για αντικαταβολή.
              </p>
            </div>
          ) : null}
        </div>

        <div className="chk-section-card chk-section-card--bare">
          <div className="chk-totals">
            <div className="chk-total-row">
              <span>ΥΠΟΣΥΝΟΛΟ</span>
              <span>{subtotal}€</span>
            </div>
            <div className="chk-total-row">
              <span>ΑΠΟΣΤΟΛΗ</span>
              <span className={computedShipping === 0 ? "chk-total-ship-free" : ""}>
                {computedShipping === 0 ? "Δωρεάν" : `${computedShipping}€`}
              </span>
            </div>
            <div className="chk-total-row chk-total-row--final">
              <span>ΣΥΝΟΛΟ</span>
              <div className="chk-total-final-wrap">
                <span className="chk-final-price">{total}€</span>
                <div className="chk-total-vat">Συμπεριλαμβάνεται ΦΠΑ</div>
              </div>
            </div>
          </div>
        </div>

        <div className="chk-section-card chk-section-card--bare">
          <p className="chk-privacy-note">
            Τα προσωπικά σας δεδομένα θα χρησιμοποιηθούν για την επεξεργασία της παραγγελίας σας και την
            υποστήριξη της εμπειρίας σας σε αυτόν τον ιστότοπο, όπως περιγράφεται στην{" "}
            <a href="#">Πολιτική Απορρήτου</a> μας.
          </p>
        </div>
      </div>

      <div className="chk-sticky-bar">
        <button className="btn btn-primary chk-place-btn" onClick={() => nav("confirm")} type="button">
          <span className="chk-place-btn-text">ΟΛΟΚΛΗΡΩΣΗ ΠΑΡΑΓΓΕΛΙΑΣ</span>
          <span className="chk-place-btn-arrow">»</span>
        </button>
        <div className="chk-secure-footer">🔒 Ασφαλής Πληρωμή SSL</div>
      </div>
    </div>
  );
}
