import { STORY_POINTS, TRUST_POINTS, type IconPoint } from "../data";
import { BadgeCheckIcon, BoxIcon, CardIcon, FlowerIcon, GiftIcon, OrbitIcon, StarsIcon } from "./icons";

function PointIcon({ icon }: { icon: IconPoint["icon"] }) {
  switch (icon) {
    case "gift": return <GiftIcon />;
    case "orbit": return <OrbitIcon />;
    case "flower": return <FlowerIcon />;
    case "box": return <BoxIcon />;
    case "stars": return <StarsIcon />;
    case "badge": return <BadgeCheckIcon />;
    case "card": return <CardIcon />;
  }
}

export function StoryPoints() {
  return (
    <section className="story-section" aria-label="Why collectors choose vintage Swatch">
      <div className="story-grid">
        {STORY_POINTS.map((p) => (
          <div key={p.title} className="story-point">
            <span className="story-icon"><PointIcon icon={p.icon} /></span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function TrustBar() {
  return (
    <section className="trust-section" aria-label="Store guarantees">
      <div className="trust-grid">
        {TRUST_POINTS.map((p) => (
          <div key={p.title} className="trust-point">
            <span className="trust-icon"><PointIcon icon={p.icon} /></span>
            <span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
