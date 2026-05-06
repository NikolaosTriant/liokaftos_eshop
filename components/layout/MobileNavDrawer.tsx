"use client";

import { useNav } from "../../context/NavContext";
import type { NavView } from "../../lib/types";

const LINKS: Array<{ label: string; view: NavView }> = [
  { label: "Αρχική", view: "home" },
  { label: "Κατάστημα", view: "shop" },
  { label: "Επικοινωνία", view: "contact" },
  { label: "Επιστροφές", view: "returns" },
  { label: "Όροι Χρήσης", view: "terms" },
];

export function MobileNavDrawer() {
  const { activeView, closeMenu, isMenuOpen, nav } = useNav();

  return (
    <div className={`mnav-overlay ${isMenuOpen ? "open" : ""}`}>
      <button className="mnav-backdrop" onClick={closeMenu} type="button" />
      <aside className="mnav-drawer">
        <div className="mnav-head">
          <span className="mnav-head-title">
            Menu
          </span>
          <button
            className="mnav-close"
            onClick={closeMenu}
            type="button"
          >
            ✕
          </button>
        </div>

        <div>
          {LINKS.map((link) => (
            <button
              key={link.view}
              className={`mnav-link ${activeView === link.view ? "active" : ""}`}
              onClick={() => nav(link.view)}
              type="button"
            >
              {link.label}
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}
