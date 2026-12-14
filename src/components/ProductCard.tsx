import type { Product } from "../data";
import { HeartIcon } from "./icons";

interface ProductCardProps {
  product: Product;
  variant: "finder" | "arrival";
  wished: boolean;
  onToggleWish: (id: string) => void;
  onAddToCart: (id: string) => void;
}

export default function ProductCard({ product, variant, wished, onToggleWish, onAddToCart }: ProductCardProps) {
  return (
    <article className={`product-card product-card-${variant}`}>
      <div className="pc-media-wrap">
        <a
          className="pc-media-link"
          href={product.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${product.title} — ${product.priceLabel}`}
        >
          <span className="product-card-media">
            {variant === "arrival" && (
              <span className="product-badge-arrival">
                <HeartIcon width={11} height={11} filled /> JUST ARRIVED
              </span>
            )}
            <img src={product.img} alt={product.title} loading="lazy" />
          </span>
        </a>
        <button
          type="button"
          className={`product-wish-btn${wished ? " is-wished" : ""}`}
          aria-label={wished ? `Remove ${product.title} from wishlist` : `Save ${product.title} to wishlist`}
          aria-pressed={wished}
          onClick={() => onToggleWish(product.id)}
        >
          <HeartIcon width={17} height={17} filled={wished} />
        </button>
        <button
          type="button"
          className="product-add-btn"
          aria-label={`Add ${product.title} to cart`}
          onClick={() => onAddToCart(product.id)}
        >
          Add to Bag
        </button>
      </div>
      <a
        className="product-card-info"
        href={product.href}
        target="_blank"
        rel="noreferrer"
        aria-label={`${product.title} — ${product.priceLabel}`}
      >
        {variant === "finder" && <span className="product-badge-year">{product.year}</span>}
        <span className="product-card-title">{product.title}</span>
        {variant === "finder" && <span className="product-card-sub">{product.subtitle}</span>}
        <span className="product-card-price">{product.priceLabel}</span>
      </a>
    </article>
  );
}
