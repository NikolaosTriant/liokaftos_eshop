"use client";

import { useCart } from "../../context/CartContext";
import { useNav } from "../../context/NavContext";
import { PRODUCT_IMAGES } from "../../lib/products";
import type { Product } from "../../lib/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { quickAdd } = useCart();
  const { openProduct } = useNav();
  const image = PRODUCT_IMAGES[product.id as keyof typeof PRODUCT_IMAGES];

  return (
    <article className="pc" onClick={() => openProduct(product.id)}>
      <div className="pc-img-wrap">
        <div className="pc-img-inner">
          <img alt={product.name} src={image} />
        </div>
        {product.badge ? <div className="pc-badge">{product.badge}</div> : null}
      </div>
      <div className="pc-info">
        <div className="pc-brand">{product.brand}</div>
        <div className="pc-name">{product.name}</div>
        <div className="pc-bottom">
          <span className="pc-price">{product.price}€</span>
        </div>
      </div>
      <button
        className="pc-add-bar"
        onClick={(event) => {
          event.stopPropagation();
          quickAdd(product.id);
        }}
        type="button"
      >
        <svg aria-hidden="true" height="14" viewBox="0 0 14 14" width="14">
          <line x1="7" x2="7" y1="1" y2="13" />
          <line x1="1" x2="13" y1="7" y2="7" />
        </svg>
        <span>ΠΡΟΣΘΗΚΗ</span>
      </button>
    </article>
  );
}
