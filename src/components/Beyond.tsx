import { BEYOND_CARDS } from "../data";
import { ArrowRightIcon } from "./icons";

export default function Beyond() {
  return (
    <section className="beyond-section" aria-labelledby="beyond-heading">
      <div className="beyond-inner">
        <div className="beyond-head">
          <p className="beyond-eyebrow">
            <span aria-hidden="true" /> BEYOND PRE-LOVED. <span aria-hidden="true" />
          </p>
          <h2 id="beyond-heading">NEW SWATCH WATCHES, STRAPS &amp; CARE</h2>
          <p>
            Explore new-in-box Swatch watches, replacement straps, accessories and practical care
            guides — everything you need to complete, maintain and enjoy your collection.
          </p>
        </div>
        <div className="beyond-grid">
          {BEYOND_CARDS.map((c) => (
            <a
              key={c.title}
              href={c.href}
              target="_blank"
              rel="noreferrer"
              className={`beyond-card${c.tall ? " beyond-card-tall" : ""}`}
              aria-label={`${c.title} — ${c.btn}`}
            >
              <img src={c.img} alt="" loading="lazy" />
              <span className="beyond-overlay">
                <h3>{c.title}</h3>
                {c.sub && <span className="beyond-sub">{c.sub}</span>}
                <span className={`beyond-btn${c.primary ? " beyond-btn-red" : ""}`}>
                  {c.btn} <ArrowRightIcon width={14} height={14} />
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
