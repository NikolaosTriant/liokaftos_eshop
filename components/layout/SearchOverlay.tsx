"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { PRODUCT_IMAGES, PRODUCTS } from "../../lib/products";
import { useNav } from "../../context/NavContext";

export function SearchOverlay() {
  const { closeSearch, isSearchOpen, openProduct } = useNav();
  const [query, setQuery] = useState("");
  const [mounted, setMounted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [closeSearch]);

  if (!mounted || !isSearchOpen) return null;

  const normalized = query.trim().toLowerCase();
  const results = normalized
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(normalized) ||
          p.brand.toLowerCase().includes(normalized) ||
          p.cat.toLowerCase().includes(normalized),
      ).slice(0, 8)
    : PRODUCTS.slice(0, 6);

  return createPortal(
    <>
      <div className="srch-backdrop" onClick={closeSearch} />
      <div className="srch-panel">
        <div className="srch-panel-bar">
          <span className="srch-panel-icon">⌕</span>
          <input
            ref={inputRef}
            className="srch-panel-input"
            placeholder="Αναζήτηση προϊόντος..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            className="srch-panel-close"
            onClick={closeSearch}
            type="button"
          >
            ✕
          </button>
        </div>
        <div className="srch-panel-label">
          {normalized ? `${results.length} αποτελέσματα` : "ΠΡΟΤΕΙΝΟΜΕΝΑ ΠΡΟΪΟΝΤΑ"}
        </div>
        <div className="srch-panel-results">
          {results.length === 0 ? (
            <div className="srch-panel-empty">Δεν βρέθηκαν αποτελέσματα</div>
          ) : (
            results.map((product) => (
              <button
                key={product.id}
                className="srch-row"
                onClick={() => {
                  closeSearch();
                  openProduct(product.id);
                }}
                type="button"
              >
                <div className="srch-row-img">
                  <img
                    src={PRODUCT_IMAGES[product.id as keyof typeof PRODUCT_IMAGES]}
                    alt={product.name}
                  />
                </div>
                <div className="srch-row-info">
                  <span className="srch-row-brand">{product.brand}</span>
                  <span className="srch-row-name">{product.name}</span>
                </div>
                <span className="srch-row-price">{product.price}€</span>
              </button>
            ))
          )}
        </div>
      </div>
    </>,
    document.body,
  );
}
