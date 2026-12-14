import { JUST_ARRIVED, SITE } from "../data";
import ProductCard from "./ProductCard";

interface JustArrivedProps {
  wishlist: string[];
  onToggleWish: (id: string) => void;
  onAddToCart: (id: string) => void;
}

export default function JustArrived({ wishlist, onToggleWish, onAddToCart }: JustArrivedProps) {
  return (
    <section className="arrivals-section" aria-labelledby="arrivals-heading">
      <div className="arrivals-inner">
        <div className="section-head">
          <h2 id="arrivals-heading">Just Arrived</h2>
          <p>
            Freshly curated pre-owned Swatch watches from the 80s, 90s, and beyond, selected for
            collectors who love original designs, rare details, and vintage Swatch character.
          </p>
        </div>
        <div className="arrivals-grid">
          {JUST_ARRIVED.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              variant="arrival"
              wished={wishlist.includes(p.id)}
              onToggleWish={onToggleWish}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
        <div className="arrivals-action">
          <a className="btn-red" href={`${SITE}/collections/used-swatch`} target="_blank" rel="noreferrer">
            VIEW ALL NEW ARRIVALS
          </a>
        </div>
      </div>
    </section>
  );
}
