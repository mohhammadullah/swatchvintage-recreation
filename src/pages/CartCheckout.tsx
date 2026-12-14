import { useMemo, useState, type FormEvent } from "react";
import { findProduct, formatTk, type Product } from "../data";
import { ArrowRightIcon, CheckIcon, TrashIcon } from "../components/icons";

export interface CartActions {
  cart: Record<string, number>;
  onSetQty: (id: string, qty: number) => void;
  onRemoveFromCart: (id: string) => void;
}

function cartRows(cart: Record<string, number>): { product: Product; qty: number }[] {
  return Object.entries(cart)
    .map(([id, qty]) => ({ product: findProduct(id), qty }))
    .filter((x): x is { product: Product; qty: number } => Boolean(x.product));
}

function CartLineItems({ cart, onSetQty, onRemoveFromCart, editable }: CartActions & { editable: boolean }) {
  const rows = cartRows(cart);
  return (
    <ul className="cart-page-items">
      {rows.map(({ product, qty }) => (
        <li key={product.id} className="cart-page-item">
          <a href={product.href} className="cart-page-img">
            <img src={product.img} alt="" />
          </a>
          <div className="cart-page-info">
            <a href={product.href}>{product.title}</a>
            <span>{product.priceLabel}</span>
            {editable ? (
              <div className="drawer-qty">
                <button type="button" aria-label="Decrease quantity" onClick={() => onSetQty(product.id, qty - 1)}>−</button>
                <span>{qty}</span>
                <button type="button" aria-label="Increase quantity" onClick={() => onSetQty(product.id, qty + 1)}>+</button>
              </div>
            ) : (
              <span className="cart-page-qty">Qty {qty}</span>
            )}
          </div>
          <strong>{formatTk(product.price * qty)}</strong>
          {editable && (
            <button type="button" className="drawer-remove" aria-label={`Remove ${product.title}`} onClick={() => onRemoveFromCart(product.id)}>
              <TrashIcon width={17} height={17} />
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}

export function CartPage({ cart, onSetQty, onRemoveFromCart }: CartActions) {
  const rows = cartRows(cart);
  const subtotal = rows.reduce((s, r) => s + r.product.price * r.qty, 0);

  return (
    <section className="page-wrap page-wrap-wide">
      <p className="eyebrow-red">YOUR BAG</p>
      <h1 className="page-title">Shopping Cart</h1>
      {rows.length === 0 ? (
        <>
          <p className="page-lead">Your bag is empty. Explore over 1,500 authentic 80s &amp; 90s vintage Swatches, inspected and fitted with fresh batteries.</p>
          <a className="btn-red" href="/collections/used-swatch">SHOP NEW ARRIVALS</a>
        </>
      ) : (
        <div className="cart-layout">
          <div>
            <CartLineItems cart={cart} onSetQty={onSetQty} onRemoveFromCart={onRemoveFromCart} editable />
          </div>
          <aside className="cart-summary">
            <h2>Order Summary</h2>
            <p className="cart-summary-row"><span>Subtotal</span><strong>{formatTk(subtotal)}</strong></p>
            <p className="cart-summary-note">Shipping calculated at checkout. Every watch is tested with a new battery and includes a 1-year guarantee.</p>
            <a className="btn-red cart-summary-btn" href="/checkout">
              PROCEED TO CHECKOUT <ArrowRightIcon width={14} height={14} />
            </a>
            <a className="cart-continue" href="/collections/used-swatch">← Continue shopping</a>
          </aside>
        </div>
      )}
    </section>
  );
}

interface CheckoutPageProps extends CartActions {
  onClearCart: () => void;
}

export function CheckoutPage({ cart, onSetQty, onRemoveFromCart, onClearCart }: CheckoutPageProps) {
  const [placed, setPlaced] = useState<string | null>(null);
  const rows = cartRows(cart);
  const subtotal = useMemo(() => rows.reduce((s, r) => s + r.product.price * r.qty, 0), [rows]);

  if (placed) {
    return (
      <section className="page-wrap">
        <span className="drawer-empty-icon"><CheckIcon width={32} height={32} /></span>
        <p className="eyebrow-red">ORDER CONFIRMED (DEMO)</p>
        <h1 className="page-title">Thank You!</h1>
        <p className="page-lead">
          Your demo order <strong>{placed}</strong> has been recorded locally in this recreation.
          No payment was taken and no order was sent — this checkout is a front-end demonstration only.
        </p>
        <a className="btn-red" href="/collections/used-swatch">CONTINUE SHOPPING</a>
      </section>
    );
  }

  if (rows.length === 0) {
    return (
      <section className="page-wrap">
        <h1 className="page-title">Checkout</h1>
        <p className="page-lead">Your bag is empty — add a watch before checking out.</p>
        <a className="btn-red" href="/collections/used-swatch">BROWSE USED SWATCHES</a>
      </section>
    );
  }

  function placeOrder(e: FormEvent): void {
    e.preventDefault();
    const ref = `SV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    onClearCart();
    setPlaced(ref);
  }

  return (
    <section className="page-wrap page-wrap-wide">
      <p className="eyebrow-red">CHECKOUT</p>
      <h1 className="page-title">Checkout</h1>
      <p className="demo-banner" role="note">
        Demonstration checkout for this website recreation — no payment is taken and no order is sent anywhere.
      </p>
      <div className="cart-layout">
        <form className="checkout-form" onSubmit={placeOrder}>
          <h2>Contact &amp; Shipping</h2>
          <label>
            Full name
            <input required type="text" name="name" autoComplete="name" placeholder="Your name" />
          </label>
          <label>
            Email
            <input required type="email" name="email" autoComplete="email" placeholder="you@example.com" />
          </label>
          <label>
            Street address
            <input required type="text" name="address" autoComplete="street-address" placeholder="Street and house number" />
          </label>
          <div className="form-row-2">
            <label>
              City
              <input required type="text" name="city" autoComplete="address-level2" placeholder="City" />
            </label>
            <label>
              Postal code
              <input required type="text" name="postcode" autoComplete="postal-code" placeholder="Postal code" />
            </label>
          </div>
          <label>
            Country
            <input required type="text" name="country" autoComplete="country-name" placeholder="Country" />
          </label>
          <h2>Payment (demo)</h2>
          <label className="radio-label">
            <input type="radio" name="payment" value="card" defaultChecked /> Credit / debit card
          </label>
          <label className="radio-label">
            <input type="radio" name="payment" value="paypal" /> PayPal
          </label>
          <p className="form-note">Payment details are never collected in this demo — the form above only simulates the flow.</p>
          <button type="submit" className="btn-red checkout-submit">
            PLACE ORDER — {formatTk(subtotal)}
          </button>
        </form>
        <aside className="cart-summary">
          <h2>Your Order</h2>
          <CartLineItems cart={cart} onSetQty={onSetQty} onRemoveFromCart={onRemoveFromCart} editable={false} />
          <p className="cart-summary-row"><span>Subtotal</span><strong>{formatTk(subtotal)}</strong></p>
          <p className="cart-summary-note">Shipping &amp; taxes calculated at checkout on the real store. Every watch tested with a new battery.</p>
        </aside>
      </div>
    </section>
  );
}
