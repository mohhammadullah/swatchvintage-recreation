import { REVIEWS } from "../data";
import { StarIcon } from "./icons";

export default function Testimonials() {
  const loop = [...REVIEWS, ...REVIEWS];
  return (
    <section className="testimonials-section" aria-labelledby="testimonials-heading">
      <div className="testimonials-head">
        <p className="eyebrow-red">COLLECTOR STORIES</p>
        <h2 id="testimonials-heading">Loved By Vintage Swatch Collectors</h2>
        <p>
          Discover why collectors around the world trust SwatchVintage for rare nostalgic pieces
          and authentic vintage Swatches.
        </p>
        <a className="etsy-link" href="https://www.etsy.com" target="_blank" rel="noopener noreferrer">
          REVIEWS FROM ETSY
        </a>
      </div>
      <div className="testimonials-viewport">
        <div className="testimonials-track">
          {loop.map((r, i) => (
            <article key={`${r.name}-${i}`} className="review-card" aria-hidden={i >= REVIEWS.length}>
              <span className="review-badge">ETSY REVIEW</span>
              <h3>{r.name}</h3>
              <p className="review-role">{r.role.toUpperCase()}</p>
              <p className="review-stars" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((s) => (
                  <StarIcon key={s} width={15} height={15} />
                ))}
              </p>
              <p className="review-quote">{r.quote}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
