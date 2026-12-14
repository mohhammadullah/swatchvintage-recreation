import { HERO_IMG } from "../data";

export default function Hero() {
  return (
    <section className="hero" aria-label="Wear a Piece of History">
      <div className="hero-media">
        <img src={HERO_IMG} alt="Person wearing a colorful vintage Swatch watch with denim" />
      </div>
      <div className="hero-content">
        <p className="hero-eyebrow">PRE-LOVED. AUTHENTIC. TIMELESS.</p>
        <h1 className="hero-title">WEAR A PIECE OF HISTORY</h1>
        <p className="hero-text">
          From colorful classics to rare finds, browse our collection of pre-loved authentic vintage
          Swatch watches and rediscover an icon that never goes out of style.
        </p>
      </div>
    </section>
  );
}
