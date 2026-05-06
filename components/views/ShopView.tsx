"use client";

import { ProductCard } from "../shared/ProductCard";
import { BRANDS, PRODUCTS } from "../../lib/products";
import { useNav } from "../../context/NavContext";

export function ShopView() {
  const { currentBrand, setCurrentBrand } = useNav();
  const CATEGORY_ORDER = ["Ψαλίδια", "Styling", "Περιποίηση", "Αξεσουάρ"];
  const isAll = currentBrand === "Όλα";

  const filtered = isAll
    ? PRODUCTS
    : PRODUCTS.filter((product) => product.brand === currentBrand || product.cat === currentBrand);

  const grouped = isAll
    ? CATEGORY_ORDER.reduce<Record<string, typeof PRODUCTS>>((acc, cat) => {
        const items = PRODUCTS.filter((product) => product.cat === cat);
        if (items.length) acc[cat] = items;
        return acc;
      }, {})
    : null;

  return (
    <>
      <div
        style={{
          position: "sticky",
          top: "60px",
          zIndex: 100,
          background: "rgba(0,0,0,.97)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="brand-bar">
          {BRANDS.map((brand) => (
            <button
              className={`brand-tab ${brand === currentBrand ? "active" : ""}`}
              key={brand}
              onClick={() => setCurrentBrand(brand)}
              type="button"
            >
              {brand}
            </button>
          ))}
        </div>
      </div>
      {grouped ? (
        Object.entries(grouped).map(([cat, items]) => (
          <div key={cat} className="shop-category-group">
            <div className="shop-category-header">
              <span className="shop-category-title">{cat}</span>
              <div className="shop-category-line" />
              <span className="shop-category-count">{items.length} προϊόντα</span>
            </div>
            <div className="pgrid">
              {items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        ))
      ) : (
        <div className="pgrid">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
      <div style={{ height: "40px" }} />
    </>
  );
}
