import { useState } from "react";
import { JUST_ARRIVED, PRODUCTS_BY_YEAR, findProduct } from "../data";
import ProductCard from "../components/ProductCard";
import { ArrowRightIcon, CheckIcon, HeartIcon } from "../components/icons";

interface ProductPageProps {
  id: string;
  wishlist: string[];
  onToggleWish: (id: string) => void;
  onAddToCart: (id: string, qty?: number) => void;
}

export default function ProductPage({ id, wishlist, onToggleWish, onAddToCart }: ProductPageProps) {
  const [qty, setQty] = useState(1);
  const product = findProduct(id);

  if (!product) {
    return (
      <section className="page-wrap">
        <h1 className="page-title">Watch not found</h1>
        <p className="page-lead">We couldn&apos;t find that watch in this recreation&apos;s catalog.</p>
        <a className="btn-red" href="/collections/used-swatch">BROWSE USED SWATCHES</a>
      </section>
    );
  }

  const wished = wishlist.includes(product.id);
  const sameYear = product.year ? (PRODUCTS_BY_YEAR[product.year] ?? []).filter((p) => p.id !== product.id) : [];
  const related = [...sameYear, ...JUST_ARRIVED.filter((p) => p.id !== product.id && !sameYear.some((s) => s.id === p.id))].slice(0, 4);

  return (
    <div className="product-page">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <a href="/">Home</a> <span aria-hidden="true">/</span>{" "}
        <a href="/collections/used-swatch">Used Swatches</a> <span aria-hidden="true">/</span>{" "}
        <span aria-current="page">{product.title}</span>
      </nav>

      <div className="product-detail">
        <div className="product-detail-media">
          <img src={product.img} alt={product.title} />
        </div>
        <div className="product-detail-info">
          {product.year && <span className="product-badge-year">RELEASED IN {product.year}</span>}
          <h1>{product.title}</h1>
          <p className="product-detail-sub">{product.subtitle}</p>
          <p className="product-detail-price">{product.priceLabel}</p>

          <ul className="product-detail-points">
            <li><CheckIcon width={16} height={16} /> Pre-owned vintage — inspected and prepared before shipping</li>
            <li><CheckIcon width={16} height={16} /> Tested with a new battery</li>
            <li><CheckIcon width={16} height={16} /> Includes fresh battery &amp; 1-year guarantee</li>
            <li><CheckIcon width={16} height={16} /> Worldwide fast &amp; tracked shipping</li>
          </ul>

          <div className="product-buy-row">
            <div className="qty-selector" aria-label="Quantity">
              <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <span>{qty}</span>
              <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(9, q + 1))}>+</button>
            </div>
            <button type="button" className="btn-add-cart" onClick={() => onAddToCart(product.id, qty)}>
              ADD TO BAG <ArrowRightIcon width={15} height={15} />
            </button>
          </div>
          <button
            type="button"
            className={`btn-wishlist-toggle${wished ? " is-wished" : ""}`}
            aria-pressed={wished}
            onClick={() => onToggleWish(product.id)}
          >
            <HeartIcon width={17} height={17} filled={wished} />
            {wished ? "Saved to Wishlist" : "Save to Wishlist"}
          </button>
          <p className="product-detail-note">
            Every product is 100% genuine. Secure checkout — your information is protected with 256-Bit SSL Encryption.
          </p>
          {product.year && (
            <p className="product-detail-finder">
              Looking for more from this era?{" "}
              <a href={`/swatch-finder?year=${product.year}`}>Open the Swatch Finder for {product.year} →</a>
            </p>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="related-section" aria-labelledby="related-heading">
          <h2 id="related-heading">You May Also Like</h2>
          <div className="related-grid">
            {related.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                variant="finder"
                wished={wishlist.includes(p.id)}
                onToggleWish={onToggleWish}
                onAddToCart={(pid) => onAddToCart(pid)}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
