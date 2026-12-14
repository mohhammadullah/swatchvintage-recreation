import { useCallback, useEffect, useMemo, useState } from "react";
import Header, { MobileTabBar } from "./components/Header";
import Hero from "./components/Hero";
import Mood from "./components/Mood";
import ColorDiscover from "./components/ColorDiscover";
import YearFinder from "./components/YearFinder";
import Beyond from "./components/Beyond";
import { StoryPoints, TrustBar } from "./components/IconSections";
import JustArrived from "./components/JustArrived";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import Drawer, { type DrawerTab } from "./components/Drawer";
import { ArrowUpIcon, ChatIcon } from "./components/icons";
import { SITE } from "./data";

export default function App() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<DrawerTab>("cart");
  const [showTop, setShowTop] = useState(false);

  const cartCount = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart],
  );

  useEffect(() => {
    function onScroll(): void {
      setShowTop(window.scrollY > 700);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openCart = useCallback(() => {
    setDrawerTab("cart");
    setDrawerOpen(true);
  }, []);

  const openWishlist = useCallback(() => {
    setDrawerTab("wishlist");
    setDrawerOpen(true);
  }, []);

  const toggleWish = useCallback((id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const addToCart = useCallback((id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    setDrawerTab("cart");
    setDrawerOpen(true);
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setCart((prev) => {
      const next = { ...prev };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  return (
    <div className="page">
      <Header
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onOpenCart={openCart}
        onOpenWishlist={openWishlist}
      />
      <main>
        <Hero />
        <Mood />
        <ColorDiscover />
        <YearFinder wishlist={wishlist} onToggleWish={toggleWish} onAddToCart={addToCart} />
        <Beyond />
        <StoryPoints />
        <JustArrived wishlist={wishlist} onToggleWish={toggleWish} onAddToCart={addToCart} />
        <Testimonials />
        <TrustBar />
      </main>
      <Footer />

      <Drawer
        open={drawerOpen}
        tab={drawerTab}
        cart={cart}
        wishlist={wishlist}
        onClose={() => setDrawerOpen(false)}
        onTabChange={setDrawerTab}
        onSetQty={setQty}
        onRemoveFromCart={removeFromCart}
        onToggleWish={toggleWish}
        onAddToCart={addToCart}
      />

      <a
        className="chat-bubble"
        href={`${SITE}/pages/contact`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with SwatchVintage support"
      >
        <ChatIcon width={17} height={17} /> Chat
      </a>
      {showTop && (
        <button
          type="button"
          className="back-to-top"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUpIcon width={18} height={18} />
        </button>
      )}
      <MobileTabBar cartCount={cartCount} onOpenCart={openCart} />
    </div>
  );
}
