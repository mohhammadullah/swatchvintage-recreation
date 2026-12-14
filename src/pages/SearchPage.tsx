import { useState, type FormEvent } from "react";
import { searchProducts } from "../data";
import { navigateTo } from "../router";
import ProductCard from "../components/ProductCard";
import { SearchIcon } from "../components/icons";

interface SearchPageProps {
  query: string;
  wishlist: string[];
  onToggleWish: (id: string) => void;
  onAddToCart: (id: string, qty?: number) => void;
}

const SUGGESTIONS = ["GB111", "Pop Swatch", "Scuba", "1984", "Gent", "KEEP ME WARM"];

export default function SearchPage({ query, wishlist, onToggleWish, onAddToCart }: SearchPageProps) {
  const [value, setValue] = useState(query);
  const results = searchProducts(query);

  function submit(e: FormEvent): void {
    e.preventDefault();
    const q = value.trim();
    if (q) navigateTo(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <div className="collection-page">
      <div className="collection-head">
        <p className="eyebrow-red">SEARCH</p>
        <h1 className="page-title">Search Results</h1>
        <form className="search-page-form" role="search" onSubmit={submit}>
          <label className="sr-only" htmlFor="search-page-input">Search products</label>
          <input
            id="search-page-input"
            type="search"
            value={value}
            placeholder="Search by name or model code — try GB111"
            onChange={(e) => setValue(e.target.value)}
          />
          <button type="submit" aria-label="Search">
            <SearchIcon width={19} height={19} />
          </button>
        </form>
        {query.trim() ? (
          <p className="page-lead">
            {results.length} {results.length === 1 ? "result" : "results"} for “{query.trim()}”
          </p>
        ) : (
          <p className="page-lead">Type a watch name or model code above to search the archive.</p>
        )}
      </div>

      {results.length > 0 ? (
        <div className="collection-grid">
          {results.map((p) => (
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
      ) : (
        query.trim() && (
          <div className="search-empty">
            <p>No watches match “{query.trim()}” in this recreation&apos;s catalog.</p>
            <p className="search-suggestions-label">Popular searches:</p>
            <div className="collection-chips">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" onClick={() => navigateTo(`/search?q=${encodeURIComponent(s)}`)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )
      )}
    </div>
  );
}
