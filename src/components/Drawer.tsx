import { useEffect } from "react";
import { SITE, findProduct, formatTk, type Product } from "../data";
import { ArrowRightIcon, BagIcon, CheckIcon, HeartIcon, TrashIcon, XIcon } from "./icons";

export type DrawerTab = "cart" | "wishlist";

interface DrawerProps {
  open: boolean;
  tab: DrawerTab;
  cart: Record<string, number>;
  wishlist: string[];
  onClose: () => void;
  onTabChange: (tab: DrawerTab) => void;
  onSetQty: (id: string, qty: number) => void;
  onRemoveFromCart: (id: string) => void;
  onToggleWish: (id: string) => void;
  onAddToCart: (id: string) => void;
}

export default function Drawer({
  open, tab, cart, wishlist, onClose, onTabChange, onSetQty, onRemoveFromCart, onToggleWish, onAddToCart,
}: DrawerProps) {
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent): void {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const cartItems = Object.entries(cart)
    .map(([id, qty]) => ({ product: findProduct(id), qty }))
    .filter((x): x is { product: Product; qty: number } => Boolean(x.product));
  const cartCount = cartItems.reduce((sum, x) => sum + x.qty, 0);
  const subtotal = cartItems.reduce((sum, x) => sum + x.product.price * x.qty, 0);
  const wishItems = wishlist
    .map((id) => findProduct(id))
    .filter((p): p is Product => Boolean(p));

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-label={tab === "cart" ? "Shopping cart" : "Wishlist"}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-tabs" role="tablist" aria-label="Cart and wishlist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "cart"}
            className={`drawer-tab${tab === "cart" ? " is-active" : ""}`}
            onClick={() => onTabChange("cart")}
          >
            SHOPPING CART <span className="drawer-count">{cartCount}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "wishlist"}
            className={`drawer-tab${tab === "wishlist" ? " is-active" : ""}`}
            onClick={() => onTabChange("wishlist")}
          >
            WISHLIST
          </button>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close cart drawer">
            <XIcon width={17} height={17} />
          </button>
        </div>

        <p className="drawer-note">
          <span className="drawer-note-shield" aria-hidden="true">✓</span> TESTED WITH NEW BATTERY
        </p>

        <div className="drawer-body">
          {tab === "cart" ? (
            cartItems.length === 0 ? (
              <div className="drawer-empty">
                <span className="drawer-empty-icon"><BagIcon width={30} height={30} /></span>
                <p className="drawer-empty-eyebrow">— VINTAGE SWATCH ARCHIVE —</p>
                <h3>YOUR BAG IS EMPTY</h3>
                <p>Explore over 1,500 authentic 80s &amp; 90s vintage Swatches, inspected and fitted with fresh batteries.</p>
                <a className="drawer-empty-btn is-dark" href={`${SITE}/collections/used-swatch`} target="_blank" rel="noreferrer">
                  SHOP NEW ARRIVALS <span className="drawer-empty-arrow"><ArrowRightIcon width={13} height={13} /></span>
                </a>
                <a className="drawer-empty-btn" href={`${SITE}/pages/used-swatches`} target="_blank" rel="noreferrer">
                  PRE-LOVED COLLECTION <span className="drawer-empty-arrow"><ArrowRightIcon width={13} height={13} /></span>
                </a>
                <a className="drawer-empty-btn" href={`${SITE}/`} target="_blank" rel="noreferrer">
                  SWATCH PAY CONTACTLESS <span className="drawer-empty-arrow"><ArrowRightIcon width={13} height={13} /></span>
                </a>
                <ul className="drawer-perks">
                  <li><CheckIcon width={13} height={13} /> 100% Genuine Vintage Swiss Swatches</li>
                  <li><CheckIcon width={13} height={13} /> Includes Fresh Battery &amp; 1-Year Guarantee</li>
                  <li><CheckIcon width={13} height={13} /> Worldwide Fast &amp; Tracked Shipping</li>
                </ul>
              </div>
            ) : (
              <>
                <ul className="drawer-items">
                  {cartItems.map(({ product, qty }) => (
                    <li key={product.id} className="drawer-item">
                      <img src={product.img} alt="" />
                      <div className="drawer-item-info">
                        <a href={product.href} target="_blank" rel="noreferrer">{product.title}</a>
                        <span className="drawer-item-price">{product.priceLabel}</span>
                        <div className="drawer-qty">
                          <button type="button" aria-label="Decrease quantity" onClick={() => onSetQty(product.id, qty - 1)}>−</button>
                          <span aria-label={`Quantity ${qty}`}>{qty}</span>
                          <button type="button" aria-label="Increase quantity" onClick={() => onSetQty(product.id, qty + 1)}>+</button>
                        </div>
                      </div>
                      <button type="button" className="drawer-remove" aria-label={`Remove ${product.title} from cart`} onClick={() => onRemoveFromCart(product.id)}>
                        <TrashIcon width={16} height={16} />
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="drawer-foot">
                  <p className="drawer-subtotal"><span>Subtotal</span><strong>{formatTk(subtotal)}</strong></p>
                  <a className="drawer-checkout" href={`${SITE}/cart`} target="_blank" rel="noreferrer">
                    Check out <ArrowRightIcon width={15} height={15} />
                  </a>
                  <p className="drawer-shipping">Shipping &amp; taxes calculated at checkout. Every watch tested with a new battery.</p>
                </div>
              </>
            )
          ) : wishItems.length === 0 ? (
            <div className="drawer-empty">
              <span className="drawer-empty-icon is-heart"><HeartIcon width={28} height={28} /></span>
              <p className="drawer-empty-eyebrow">— VINTAGE SWATCH WISHLIST —</p>
              <h3>YOUR WISHLIST IS EMPTY</h3>
              <p>Browse our collection of vintage Swatches and click the heart icon on any watch to save it here.</p>
              <a className="drawer-empty-btn is-dark" href={`${SITE}/collections/used-swatch`} target="_blank" rel="noreferrer">
                SHOP NEW ARRIVALS <span className="drawer-empty-arrow"><ArrowRightIcon width={13} height={13} /></span>
              </a>
            </div>
          ) : (
            <ul className="drawer-items">
              {wishItems.map((p) => (
                <li key={p.id} className="drawer-item">
                  <img src={p.img} alt="" />
                  <div className="drawer-item-info">
                    <a href={p.href} target="_blank" rel="noreferrer">{p.title}</a>
                    <span className="drawer-item-price">{p.priceLabel}</span>
                    <button type="button" className="drawer-add" onClick={() => onAddToCart(p.id)}>
                      Add to Bag
                    </button>
                  </div>
                  <button type="button" className="drawer-remove" aria-label={`Remove ${p.title} from wishlist`} onClick={() => onToggleWish(p.id)}>
                    <TrashIcon width={16} height={16} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
