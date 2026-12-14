import { COLOR_CARDS, MOODS, collectionMeta, productsForCollection } from "../data";
import ProductCard from "../components/ProductCard";
import { AccessoriesContent } from "./StaticPages";

interface CollectionPageProps {
  slug: string;
  wishlist: string[];
  onToggleWish: (id: string) => void;
  onAddToCart: (id: string, qty?: number) => void;
}

export default function CollectionPage({ slug, wishlist, onToggleWish, onAddToCart }: CollectionPageProps) {
  const meta = collectionMeta(slug);

  if (!meta) {
    return (
      <section className="page-wrap">
        <h1 className="page-title">Collection not found</h1>
        <p className="page-lead">That collection doesn&apos;t exist in this recreation — browse the full used Swatch archive instead.</p>
        <a className="btn-red" href="/collections/used-swatch">BROWSE USED SWATCHES</a>
      </section>
    );
  }

  if (slug === "accessories") {
    return <AccessoriesContent />;
  }

  const products = productsForCollection(slug);

  return (
    <div className="collection-page">
      <div className="collection-head">
        <p className="eyebrow-red">{meta.eyebrow}</p>
        <h1 className="page-title">{meta.title}</h1>
        <p className="page-lead">{meta.desc}</p>
        <p className="collection-count">{products.length} {products.length === 1 ? "watch" : "watches"}</p>
      </div>

      <nav className="collection-chips" aria-label="Browse collections">
        <a href="/collections/classic">Classic</a>
        <a href="/collections/bold">Bold</a>
        <a href="/collections/funky">Funky</a>
        <a href="/collections/sporty">Sporty</a>
        {COLOR_CARDS.map((c) => (
          <a key={c.name} href={`/collections/${c.name.toLowerCase()}used`}>{c.name}</a>
        ))}
        <a href="/swatch-finder">By Year</a>
      </nav>

      <div className="collection-grid">
        {products.map((p) => (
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

      <p className="collection-foot-note">
        Explore more vintage Swatches by mood —{" "}
        {MOODS.map((m, i) => (
          <span key={m.title}>
            {i > 0 && " · "}
            <a href={`/collections/${m.title.toLowerCase()}`}>{m.title}</a>
          </span>
        ))}
      </p>
    </div>
  );
}
