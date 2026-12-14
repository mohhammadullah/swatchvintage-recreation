import { MOODS } from "../data";

export default function Mood() {
  return (
    <section className="mood-section" id="find-your-mood" aria-labelledby="mood-heading">
      <div className="mood-inner">
        <div className="mood-head">
          <h2 id="mood-heading">Find Your Swatch Mood</h2>
          <p>From timeless classics to loud collector pieces, explore vintage Swatches by the energy they bring to your wrist.</p>
        </div>
        <div className="mood-grid">
          {MOODS.map((m) => (
            <a
              key={m.title}
              href={m.href}
              target="_blank"
              rel="noreferrer"
              className={`mood-card${m.wide ? " mood-card-wide" : ""}`}
              style={{ transform: `rotate(${m.rotate})` }}
              aria-label={`Explore the ${m.title} collection`}
            >
              <span className="mood-media">
                <img src={m.img} alt="" loading="lazy" />
              </span>
              <span className="mood-panel" style={{ backgroundColor: m.bg }}>
                <span className="mood-rule" aria-hidden="true" />
                <h3 className="mood-title">{m.title}</h3>
                <span className="mood-body">{m.body}</span>
                <span className="mood-cta">
                  Explore {m.title.charAt(0) + m.title.slice(1).toLowerCase()} <span aria-hidden="true">→</span>
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
