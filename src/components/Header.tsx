import { useEffect, useState } from "react";
import { LOGO_URL, SITE } from "../data";
import SearchBox from "./SearchBox";
import {
  ArrowUpRightIcon,
  BagIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  GridIcon,
  HeartIcon,
  HomeIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
  XIcon,
} from "./icons";

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
}

const USED_LINKS = [
  { label: "Classic", href: `${SITE}/collections/classic?view=used-swatch`, dot: "#E40101" },
  { label: "Bold", href: `${SITE}/collections/bold?view=used-swatch`, dot: "#FFB000" },
  { label: "Funky", href: `${SITE}/collections/funky?view=used-swatch`, dot: "#2B8FE0" },
  { label: "Sporty", href: `${SITE}/collections/sporty?view=used-swatch`, dot: "#16C766" },
];

const COLOR_LINKS = [
  { label: "Black Colored Preloved Swatches", href: `${SITE}/collections/blackused?view=used-swatch`, dot: "#E40101" },
  { label: "Blue Colored Preloved Swatches", href: `${SITE}/collections/blueused?view=used-swatch`, dot: "#FFB000" },
  { label: "Green Colored Preloved Swatches", href: `${SITE}/collections/greenused?view=used-swatch`, dot: "#2B8FE0" },
  { label: "Orange Colored Preloved Swatches", href: `${SITE}/collections/orangeused?view=used-swatch`, dot: "#16C766" },
  { label: "Red Colored Preloved Swatches", href: `${SITE}/collections/redused?view=used-swatch`, dot: "#FF8A3D" },
  { label: "White Colored Preloved Swatches", href: `${SITE}/collections/whiteused?view=used-swatch`, dot: "#A855F7" },
  { label: "Yellow Colored Preloved Swatches", href: `${SITE}/collections/yellowused?view=used-swatch`, dot: "#E40101" },
];

const YEAR_GROUPS: { title: string; years: number[] }[] = [
  { title: "Latest", years: [2026, 2025, 2024, 2023, 2022, 2021, 2020] },
  { title: "2010s", years: [2019, 2018, 2017, 2016, 2015, 2014, 2013, 2012, 2011, 2010] },
  { title: "2000s", years: [2009, 2008, 2007, 2006, 2005, 2004, 2003, 2002, 2001, 2000] },
  { title: "1990s", years: [1999, 1998, 1997, 1996, 1995, 1994, 1993, 1992, 1991, 1990] },
  { title: "1980s", years: [1989, 1988, 1987, 1986, 1985, 1984, 1983] },
];

function MegaShell({ eyebrow, title, actionLabel, actionHref, children, wide }: {
  eyebrow: string;
  title: string;
  actionLabel: string;
  actionHref: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div className={`mega${wide ? " mega-wide" : ""}`}>
      <div className="mega-inner">
        <div className="mega-head">
          <div>
            <p className="mega-eyebrow">{eyebrow}</p>
            <p className="mega-title">{title}</p>
          </div>
          <a className="mega-action" href={actionHref} target="_blank" rel="noreferrer">
            {actionLabel} <span aria-hidden="true">→</span>
          </a>
        </div>
        {children}
        <div className="mega-rainbow" aria-hidden="true" />
      </div>
    </div>
  );
}

export default function Header({ cartCount, wishlistCount, onOpenCart, onOpenWishlist }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSection, setOpenSection] = useState<"color" | "finder" | null>(null);

  useEffect(() => {
    function onScroll(): void {
      setScrolled(window.scrollY > 170);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <div className="top-red-line" aria-hidden="true" />

      {/* ---------------- Desktop header ---------------- */}
      <header className="desktop-header">
        <div className="header-row container-wide">
          <a className="brand" href={SITE} target="_blank" rel="noreferrer" aria-label="SwatchVintage home">
            <img src={LOGO_URL} alt="SwatchVintage" width={200} height={54} />
          </a>
          <SearchBox className="header-search" id="desktop-search" />
          <div className="header-icons" aria-label="Account, wishlist and cart">
            <a href={`${SITE}/account`} target="_blank" rel="noreferrer" aria-label="Account" className="header-icon-btn">
              <UserIcon width={20} height={20} />
            </a>
            <button type="button" onClick={onOpenWishlist} aria-label={`Wishlist, ${wishlistCount} items`} className="header-icon-btn header-icon-heart">
              <HeartIcon width={20} height={20} />
              {wishlistCount > 0 && <span className="icon-badge">{wishlistCount}</span>}
            </button>
            <button type="button" onClick={onOpenCart} aria-label={`Cart, ${cartCount} items`} className="header-icon-btn">
              <BagIcon width={20} height={20} />
              {cartCount > 0 && <span className="icon-badge">{cartCount}</span>}
            </button>
          </div>
        </div>

        <div className={`nav-slot${scrolled ? " nav-slot-fixed-space" : ""}`}>
          <nav className={`black-nav${scrolled ? " black-nav-stuck" : ""}`} aria-label="Main navigation">
            <div className="nav-inner container-wide">
              <div className="shopby">
                <span className="shopby-label">SHOP BY</span>
                <div className="shopby-pills">
                  <a className="shopby-pill" href={SITE} target="_blank" rel="noreferrer">
                    <span className="shopby-pill-main">
                      New Swatch Watches <ArrowUpRightIcon width={13} height={13} />
                    </span>
                    <span className="shopby-pill-sub">Unworn Vintage Models</span>
                  </a>
                  <div className="nav-item shopby-item">
                    <a className="shopby-pill shopby-pill-active" href={`${SITE}/pages/used-swatches`} aria-current="page">
                      <span className="shopby-pill-main">
                        Used Swatch watches <ChevronDownIcon width={13} height={13} />
                      </span>
                      <span className="shopby-pill-sub">Pre-Owned &amp; Vintage</span>
                    </a>
                    <MegaShell
                      eyebrow="EXPLORE COLLECTION"
                      title="Used Swatch"
                      actionLabel="View All Used Swatches"
                      actionHref={`${SITE}/collections/used-swatch`}
                    >
                      <ul className="mega-links mega-links-4">
                        {USED_LINKS.map((l) => (
                          <li key={l.label}>
                            <a href={l.href} target="_blank" rel="noreferrer">
                              <span className="mega-dot" style={{ background: l.dot }} /> {l.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </MegaShell>
                  </div>
                </div>
              </div>

              <span className="nav-divider" aria-hidden="true" />

              <ul className="nav-list">
                <li className="nav-item">
                  <a className="nav-link" href={`${SITE}/collections/menused?view=used-swatch`} target="_blank" rel="noreferrer">
                    Color <ChevronDownIcon width={13} height={13} />
                  </a>
                  <MegaShell
                    eyebrow="EXPLORE COLLECTION"
                    title="Color"
                    actionLabel="View all Color"
                    actionHref={`${SITE}/collections/menused?view=used-swatch`}
                  >
                    <ul className="mega-links mega-links-cols">
                      {COLOR_LINKS.map((l) => (
                        <li key={l.label}>
                          <a href={l.href} target="_blank" rel="noreferrer">
                            <span className="mega-dot" style={{ background: l.dot }} /> {l.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </MegaShell>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href={`${SITE}/pages/swatch-by-the-year`} target="_blank" rel="noreferrer">
                    Swatch Finder <ChevronDownIcon width={13} height={13} />
                  </a>
                  <MegaShell
                    eyebrow="EXPLORE THE ARCHIVE"
                    title="Shop Vintage Swatch by Release Year"
                    actionLabel="Browse complete archive"
                    actionHref={`${SITE}/pages/swatch-by-the-year`}
                    wide
                  >
                    <div className="mega-years">
                      {YEAR_GROUPS.map((g) => (
                        <div key={g.title} className="mega-year-group">
                          <h3>
                            <span className="mega-dot" style={{ background: g.title === "Latest" ? "#E40101" : g.title === "2010s" ? "#FFB000" : g.title === "2000s" ? "#16C766" : g.title === "1990s" ? "#2B8FE0" : "#A855F7" }} />
                            {g.title}
                          </h3>
                          <ul>
                            {g.years.map((y) => (
                              <li key={y}>
                                <a href={`${SITE}/pages/swatch-by-the-year?year=${y}`} target="_blank" rel="noreferrer">{y}</a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <p className="mega-range">
                      <span>ARCHIVE RANGE</span> 1983 — 2026
                    </p>
                  </MegaShell>
                </li>
                <li>
                  <a className="nav-link nav-link-red" href={`${SITE}/collections/used-swatch`} target="_blank" rel="noreferrer">
                    Browse Preloved
                  </a>
                </li>
                <li>
                  <a className="nav-link" href={`${SITE}/blogs/news`} target="_blank" rel="noreferrer">Blogs</a>
                </li>
                <li>
                  <a className="nav-link" href={`${SITE}/pages/contact`} target="_blank" rel="noreferrer">Contact</a>
                </li>
              </ul>
            </div>
            <div className="nav-rainbow" aria-hidden="true" />
          </nav>
        </div>
      </header>

      {/* ---------------- Mobile header ---------------- */}
      <header className="mobile-header">
        <div className="mobile-header-row">
          <button
            type="button"
            className="mobile-square-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <XIcon width={22} height={22} /> : <MenuIcon width={22} height={22} />}
          </button>
          <a className="brand-mobile" href={SITE} target="_blank" rel="noreferrer" aria-label="SwatchVintage home">
            <img src={LOGO_URL} alt="SwatchVintage" width={150} height={41} />
          </a>
          <div className="mobile-header-icons">
            <button type="button" className="mobile-square-btn mobile-heart" onClick={onOpenWishlist} aria-label={`Wishlist, ${wishlistCount} items`}>
              <HeartIcon width={21} height={21} />
            </button>
            <button type="button" className="mobile-square-btn" onClick={onOpenCart} aria-label={`Cart, ${cartCount} items`}>
              <BagIcon width={21} height={21} />
              {cartCount > 0 && <span className="icon-badge">{cartCount}</span>}
            </button>
          </div>
        </div>
        <SearchBox className="mobile-search" id="mobile-search" />
        <div className="mobile-rainbow" aria-hidden="true" />
      </header>

      {/* ---------------- Mobile drawer menu ---------------- */}
      {menuOpen && (
        <div className="mobile-menu-overlay" onClick={() => setMenuOpen(false)}>
          <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="mm-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
              <XIcon width={22} height={22} />
            </button>
            <nav aria-label="Mobile navigation">
              <div className="mm-group">
                <button
                  type="button"
                  className="mm-item"
                  aria-expanded={openSection === "color"}
                  onClick={() => setOpenSection(openSection === "color" ? null : "color")}
                >
                  Color <ChevronRightIcon width={18} height={18} />
                </button>
                {openSection === "color" &&
                  COLOR_LINKS.map((l) => (
                    <a key={l.label} className="mm-sub" href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
                  ))}
              </div>
              <div className="mm-group">
                <button
                  type="button"
                  className="mm-item"
                  aria-expanded={openSection === "finder"}
                  onClick={() => setOpenSection(openSection === "finder" ? null : "finder")}
                >
                  Swatch Finder <ChevronRightIcon width={18} height={18} />
                </button>
                {openSection === "finder" &&
                  YEAR_GROUPS.flatMap((g) => g.years).map((y) => (
                    <a key={y} className="mm-sub" href={`${SITE}/pages/swatch-by-the-year?year=${y}`} target="_blank" rel="noreferrer">{y}</a>
                  ))}
              </div>
              <a className="mm-item" href={`${SITE}/collections/used-swatch`} target="_blank" rel="noreferrer">Browse Preloved</a>
              <a className="mm-item" href={`${SITE}/blogs/news`} target="_blank" rel="noreferrer">Blogs</a>
              <a className="mm-item" href={`${SITE}/pages/contact`} target="_blank" rel="noreferrer">Contact</a>
              <a className="mm-item" href={SITE} target="_blank" rel="noreferrer">New Swatches</a>
            </nav>
            <div className="mm-account">
              <p>My Account</p>
              <a className="mm-login" href={`${SITE}/account`} target="_blank" rel="noreferrer">LOG IN</a>
              <a className="mm-register" href={`${SITE}/account/register`} target="_blank" rel="noreferrer">REGISTER</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function MobileTabBar({ cartCount, onOpenCart }: { cartCount: number; onOpenCart: () => void }) {
  function focusSearch(): void {
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.setTimeout(() => document.getElementById("mobile-search")?.focus(), 450);
  }
  return (
    <nav className="mobile-tabbar" aria-label="Mobile quick navigation">
      <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Home">
        <HomeIcon width={23} height={23} />
      </button>
      <button
        type="button"
        aria-label="Collections"
        onClick={() => document.getElementById("find-your-mood")?.scrollIntoView({ behavior: "smooth" })}
      >
        <GridIcon width={23} height={23} />
      </button>
      <button type="button" onClick={onOpenCart} aria-label={`Cart, ${cartCount} items`}>
        <BagIcon width={23} height={23} />
        <span className="tabbar-badge">{cartCount}</span>
      </button>
      <button type="button" onClick={focusSearch} aria-label="Search">
        <SearchIcon width={23} height={23} />
      </button>
    </nav>
  );
}
