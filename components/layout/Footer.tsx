"use client";

import { useNav } from "../../context/NavContext";

export function Footer() {
  const { nav } = useNav();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-logo-col">
          <div className="footer-logo">
            <img alt="LIOKAFTOS logo" className="footer-logo-mark" src="/Logo_Mark.png" />
            <span className="footer-logo-wordmark">
              <img alt="LIOKAFTOS" className="footer-logo-text" src="/LIOKAFTOS.png" />
              <img alt="Hair Studio" className="footer-logo-sub" src="/HAIR_STUDIO.png" />
            </span>
          </div>
        </div>

        <div className="footer-links">
          <button className="footer-link-button" onClick={() => nav("shop")} type="button">
            Shop
          </button>
          <button className="footer-link-button" onClick={() => nav("contact")} type="button">
            Επικοινωνία
          </button>
          <button className="footer-link-button" onClick={() => nav("returns")} type="button">
            Επιστροφές
          </button>
          <button className="footer-link-button" onClick={() => nav("terms")} type="button">
            Όροι Χρήσης
          </button>
        </div>

        <div className="footer-copy footer-copyright">© 2025 LIOKAFTOS HAIR STUDIO. ALL RIGHTS RESERVED.</div>
      </div>
    </footer>
  );
}
