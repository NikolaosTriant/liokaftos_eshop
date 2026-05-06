"use client";

import { useNav } from "../../context/NavContext";

export function ContactView() {
  const { nav } = useNav();

  return (
    <>
      <button className="pd-back" onClick={() => nav("home")} type="button">
        <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Πίσω
      </button>
      <div className="info-page">
        <div className="info-page-eyebrow">LIOKAFTOS HAIR STUDIO</div>
        <h2 className="info-page-title">Επικοινωνία</h2>

        <div className="info-card">
          <div className="info-row">
            <div className="info-row-icon">
              <svg fill="none" height="18" stroke="var(--orange)" strokeWidth="1.8" viewBox="0 0 24 24" width="18">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <div>
              <div className="info-row-label">Διεύθυνση</div>
              <div className="info-row-val">
                Αγωνιστών Στρατοπέδου Χαϊδαρίου 87–89
                <br />
                Χαϊδάρι 124 61, Αττική
              </div>
            </div>
          </div>
          <div className="info-row">
            <div className="info-row-icon">
              <svg fill="none" height="18" stroke="var(--orange)" strokeWidth="1.8" viewBox="0 0 24 24" width="18">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.22 1.18 2 2 0 012.2 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006 6l1.27-.61a2 2 0 012.11.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
            </div>
            <div>
              <div className="info-row-label">Τηλέφωνο</div>
              <div className="info-row-val">
                <a href="tel:2105326096" style={{ color: "var(--orange)" }}>
                  210 532 6096
                </a>
              </div>
            </div>
          </div>
          <div className="info-row">
            <div className="info-row-icon">
              <svg fill="none" height="18" stroke="var(--orange)" strokeWidth="1.8" viewBox="0 0 24 24" width="18">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <div>
              <div className="info-row-label">Email</div>
              <div className="info-row-val">
                <a href="mailto:info@liokaftos.gr" style={{ color: "var(--orange)" }}>
                  info@liokaftos.gr
                </a>
              </div>
            </div>
          </div>
          <div className="info-row" style={{ border: "none", paddingBottom: 0 }}>
            <div className="info-row-icon">
              <svg fill="none" height="18" stroke="var(--orange)" strokeWidth="1.8" viewBox="0 0 24 24" width="18">
                <rect height="20" rx="5" width="20" x="2" y="2" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </div>
            <div>
              <div className="info-row-label">Instagram</div>
              <div className="info-row-val">
                <a href="https://instagram.com/liokaftos_hairstudio" style={{ color: "var(--orange)" }}>
                  @liokaftos_hairstudio
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="info-card" style={{ marginTop: "16px" }}>
          <div className="info-card-title">Ώρες Λειτουργίας</div>
          <div className="info-hours-row">
            <span>Δευτέρα — Παρασκευή</span>
            <span>09:00 — 20:00</span>
          </div>
          <div className="info-hours-row">
            <span>Σάββατο</span>
            <span>09:00 — 17:00</span>
          </div>
          <div className="info-hours-row" style={{ color: "var(--txt3)", border: "none" }}>
            <span>Κυριακή</span>
            <span>Κλειστά</span>
          </div>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => nav("shop")}
          style={{ width: "100%", marginTop: "20px" }}
          type="button"
        >
          ΕΠΙΣΚΕΦΤΕΙΤΕ ΤΟ SHOP
        </button>
      </div>
    </>
  );
}
