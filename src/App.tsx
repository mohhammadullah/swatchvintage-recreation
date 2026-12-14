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
import ProductPage from "./pages/ProductPage";
import CollectionPage from "./pages/CollectionPage";
import SearchPage from "./pages/SearchPage";
import { CartPage, CheckoutPage } from "./pages/CartCheckout";
import {
  AccountPage,
  BlogPostPage,
  BlogsPage,
  CarePage,
  ContactPage,
  NotFoundContent,
  PolicyPage,
} from "./pages/StaticPages";
import { ArrowUpIcon, ChatIcon } from "./components/icons";
import {
  NAVIGATE_EVENT,
  currentPath,
  parseRoute,
  routeTitle,
  type Route,
} from "./router";

export default function App() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<DrawerTab>("cart");
  const [showTop, setShowTop] = useState(false);
  const [route, setRoute] = useState<Route>(() => parseRoute(currentPath()));

  const cartCount = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart],
  );

  /* ---- routing: respond to navigateTo() and browser back/forward ---- */
  useEffect(() => {
    function applyRoute(): void {
      const next = parseRoute(currentPath());
      setRoute(next);
      setDrawerOpen(false);
      document.title = routeTitle(next);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
    window.addEventListener(NAVIGATE_EVENT, applyRoute);
    window.addEventListener("popstate", applyRoute);
    document.title = routeTitle(parseRoute(currentPath()));
    return () => {
      window.removeEventListener(NAVIGATE_EVENT, applyRoute);
      window.removeEventListener("popstate", applyRoute);
    };
  }, []);

  /* ---- intercept internal anchor clicks -> SPA navigation ---- */
  useEffect(() => {
    function onClick(e: MouseEvent): void {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const target = e.target as Element | null;
      const anchor = target?.closest?.("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || !href.startsWith("/") || href.startsWith("//")) return;
      e.preventDefault();
      if (href === currentPath()) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      window.history.pushState({}, "", href);
      window.dispatchEvent(new Event(NAVIGATE_EVENT));
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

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

  const addToCart = useCallback((id: string, qty = 1) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + qty }));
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

  const clearCart = useCallback(() => setCart({}), []);

  const shop = { wishlist, onToggleWish: toggleWish, onAddToCart: addToCart };

  function renderMain() {
    switch (route.name) {
      case "home":
        return (
          <>
            <Hero />
            <Mood />
            <ColorDiscover />
            <YearFinder {...shop} />
            <Beyond />
            <StoryPoints />
            <JustArrived {...shop} />
            <Testimonials />
            <TrustBar />
          </>
        );
      case "product":
        return <ProductPage id={route.id} {...shop} />;
      case "collection":
        return <CollectionPage slug={route.slug} {...shop} />;
      case "search":
        return <SearchPage key={route.query} query={route.query} {...shop} />;
      case "finder":
        return <YearFinder key={route.year ?? "default"} initialYear={route.year} {...shop} />;
      case "cart":
        return <CartPage cart={cart} onSetQty={setQty} onRemoveFromCart={removeFromCart} />;
      case "checkout":
        return (
          <CheckoutPage
            cart={cart}
            onSetQty={setQty}
            onRemoveFromCart={removeFromCart}
            onClearCart={clearCart}
          />
        );
      case "contact":
        return <ContactPage />;
      case "account":
        return <AccountPage mode={route.mode} />;
      case "care":
        return <CarePage />;
      case "blogs":
        return <BlogsPage />;
      case "blog":
        return <BlogPostPage slug={route.slug} />;
      case "policy":
        return <PolicyPage slug={route.slug} />;
      case "notfound":
        return <NotFoundContent path={route.path} />;
    }
  }

  return (
    <div className="page">
      <Header
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onOpenCart={openCart}
        onOpenWishlist={openWishlist}
      />
      <main>{renderMain()}</main>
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

      <a className="chat-bubble" href="/contact" aria-label="Chat with SwatchVintage support — opens contact page">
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
