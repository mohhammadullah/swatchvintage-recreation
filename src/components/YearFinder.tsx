import { useEffect, useRef, useState } from "react";
import { PRODUCTS_BY_YEAR, YEARS } from "../data";
import ProductCard from "./ProductCard";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";

interface YearFinderProps {
  wishlist: string[];
  onToggleWish: (id: string) => void;
  onAddToCart: (id: string) => void;
  initialYear?: number | null;
}

export default function YearFinder({ wishlist, onToggleWish, onAddToCart, initialYear }: YearFinderProps) {
  const [year, setYear] = useState<number>(() =>
    initialYear !== null && initialYear !== undefined && YEARS.some((y) => y.year === initialYear)
      ? initialYear
      : 2016,
  );
  const stripRef = useRef<HTMLDivElement>(null);
  const activePillRef = useRef<HTMLButtonElement>(null);

  const info = YEARS.find((y) => y.year === year) ?? YEARS[4];
  const products = PRODUCTS_BY_YEAR[year] ?? [];

  useEffect(() => {
    const strip = stripRef.current;
    const pill = activePillRef.current;
    if (!strip || !pill) return;
    const left = pill.offsetLeft - strip.clientWidth / 2 + pill.clientWidth / 2;
    strip.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [year]);

  function nudge(dir: 1 | -1): void {
    stripRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  }

  return (
    <section className="year-section" aria-labelledby="year-heading">
      <div className="year-inner">
        <div className="section-head">
          <p className="eyebrow-red">SWATCH FINDER</p>
          <h2 id="year-heading">Find Vintage Swatch Watches by Year</h2>
          <p>Choose a release year, then browse the watches that match the exact production period you want.</p>
        </div>

        <div className="year-box">
          <div className="year-box-top">
            <div>
              <p className="year-count">
                {info.count} {info.count === 1 ? "WATCH" : "WATCHES"} AVAILABLE FROM {year}
              </p>
              <h3>Swatch watches from {year}</h3>
            </div>
            <a
              className="btn-black-pill"
              href={`/collections/year-${year}`}
            >
              VIEW ALL {year} WATCHES
            </a>
          </div>

          <label className="year-select-label" htmlFor="year-select">CHOOSE PRODUCTION YEAR</label>
          <select
            id="year-select"
            className="year-select"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            aria-label="Choose production year"
          >
            {YEARS.map((y) => (
              <option key={y.year} value={y.year}>
                {y.year} ({y.count})
              </option>
            ))}
          </select>

          <div className="year-pills-row">
            <button type="button" className="year-arrow" onClick={() => nudge(-1)} aria-label="Previous years">
              <ChevronLeftIcon width={17} height={17} />
            </button>
            <div className="year-pills" ref={stripRef} role="group" aria-label="Production years">
              {YEARS.map((y) => {
                const active = y.year === year;
                return (
                  <button
                    key={y.year}
                    type="button"
                    ref={active ? activePillRef : undefined}
                    className={`year-pill${active ? " is-active" : ""}`}
                    aria-pressed={active}
                    onClick={() => setYear(y.year)}
                  >
                    {y.year}
                    <span className="year-pill-count">{y.count}</span>
                  </button>
                );
              })}
            </div>
            <button type="button" className="year-arrow" onClick={() => nudge(1)} aria-label="Next years">
              <ChevronRightIcon width={17} height={17} />
            </button>
          </div>

          <div className="year-products" key={year}>
            {products.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                variant="finder"
                wished={wishlist.includes(p.id)}
                onToggleWish={onToggleWish}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
