import { COLOR_CARDS, SITE } from "../data";
import { ClockDashedIcon } from "./icons";

export default function ColorDiscover() {
  return (
    <section className="color-section" aria-labelledby="color-heading">
      <div className="color-inner">
        <div className="section-head">
          <h2 id="color-heading">Discover By Color</h2>
          <p>Explore vintage Swatch watches by color and find the perfect tone for your wrist or collection.</p>
        </div>
        <div className="color-grid">
          {COLOR_CARDS.map((c) => (
            <a key={c.name} href={c.href} target="_blank" rel="noreferrer" className="color-card">
              <span
                className="color-circle"
                style={{ background: `radial-gradient(circle at 50% 50%, ${c.inner} 0 60%, ${c.outer} 61% 100%)` }}
                aria-hidden="true"
              />
              <h3>{c.name}</h3>
              <p>{c.desc}</p>
            </a>
          ))}
          <a href={`${SITE}/collections/used-swatch`} target="_blank" rel="noreferrer" className="color-card color-card-all">
            <span className="color-all-eyebrow">ALL COLORS</span>
            <span className="color-clock" aria-hidden="true">
              <ClockDashedIcon width={110} height={110} />
            </span>
            <h3>View All Colors</h3>
            <p>Explore the full vintage Swatch color archive.</p>
          </a>
        </div>
      </div>
    </section>
  );
}
