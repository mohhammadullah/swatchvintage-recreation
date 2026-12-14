import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ALL_PRODUCTS, type Product } from "../data";
import { navigateTo } from "../router";
import { SearchIcon } from "./icons";

interface SearchBoxProps {
  id?: string;
  className?: string;
}

export default function SearchBox({ id, className = "" }: SearchBoxProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputId = useId();

  const results: Product[] = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return ALL_PRODUCTS.filter((p) => p.title.toLowerCase().includes(q)).slice(0, 6);
  }, [query]);

  useEffect(() => {
    function onDocClick(e: MouseEvent): void {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  function submitSearch(): void {
    const q = query.trim();
    if (!q) return;
    setOpen(false);
    navigateTo(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <div ref={rootRef} className={`searchbox ${className}`}>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          submitSearch();
        }}
      >
        <label className="sr-only" htmlFor={id ?? inputId}>
          Search products
        </label>
        <input
          id={id ?? inputId}
          type="search"
          value={query}
          placeholder="Search products"
          autoComplete="off"
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
          }}
        />
        <button type="submit" aria-label="Search" className="searchbox-btn">
          <SearchIcon width={19} height={19} />
        </button>
      </form>
      {open && query.trim().length >= 2 && (
        <div className="searchbox-results" role="listbox" aria-label="Search results">
          {results.length > 0 ? (
            results.map((p) => (
              <a
                key={p.id}
                href={p.href}
                onClick={() => setOpen(false)}
                className="searchbox-result"
              >
                <img src={p.img} alt="" loading="lazy" />
                <span className="searchbox-result-text">
                  <span className="searchbox-result-title">{p.title}</span>
                  <span className="searchbox-result-price">{p.priceLabel}</span>
                </span>
              </a>
            ))
          ) : (
            <p className="searchbox-empty">No watches match “{query.trim()}”. Try a model code like GB111.</p>
          )}
        </div>
      )}
    </div>
  );
}
