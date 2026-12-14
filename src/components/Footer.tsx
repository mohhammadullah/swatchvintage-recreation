import { useState, type FormEvent } from "react";
import { LOGO_URL, SITE } from "../data";
import { ArrowRightIcon, CheckIcon, FacebookIcon, InstagramIcon, MailIcon } from "./icons";

const INFO_LINKS = [
  { label: "Privacy Policy", href: `${SITE}/policies/privacy-policy` },
  { label: "Shipping Policy", href: `${SITE}/policies/shipping-policy` },
  { label: "Refund Policy", href: `${SITE}/policies/refund-policy` },
  { label: "Terms of Service", href: `${SITE}/policies/terms-of-service` },
  { label: "Contact Information", href: `${SITE}/pages/contact` },
  { label: "Order Support Center", href: `${SITE}/pages/order-support-center` },
];

const PAYMENTS = ["VISA", "Mastercard", "AMEX", "PayPal", "Apple Pay", "Google Pay", "Shop Pay", "Klarna"];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function subscribe(e: FormEvent): void {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
  }

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <a href={SITE} target="_blank" rel="noreferrer" aria-label="SwatchVintage home" className="footer-logo">
            <img src={LOGO_URL} alt="SwatchVintage" loading="lazy" />
          </a>
          <p className="footer-tagline">
            Original watches. Remarkable stories. Always
            <br />
            unmistakably Swatch.
          </p>
        </div>

        <hr className="footer-rule" />

        <div className="footer-grid">
          <div className="footer-col">
            <h3><span className="footer-dot" aria-hidden="true" />USED SWATCH COLLECTION</h3>
            <p>
              Discover authentic used Swatch watches selected for collectors and enthusiasts. Every
              piece is inspected and prepared to help you find the right vintage style.
            </p>
            <div className="footer-socials">
              <a href="https://www.facebook.com/SwatchVintageNL" target="_blank" rel="noreferrer" aria-label="SwatchVintage on Facebook">
                <FacebookIcon width={18} height={18} />
              </a>
              <a href="https://www.instagram.com/swatchvintagenl/" target="_blank" rel="noreferrer" aria-label="SwatchVintage on Instagram">
                <InstagramIcon width={18} height={18} />
              </a>
            </div>
          </div>

          <nav className="footer-col" aria-label="Information">
            <h3><span className="footer-dot" aria-hidden="true" />INFORMATION</h3>
            <ul>
              {INFO_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <h3><span className="footer-dot" aria-hidden="true" />COMPANY INFORMATION</h3>
            <address>
              Cayman Kai S.L.
              <br />
              Calle Victoria 6
              <br />
              11170 Medina Sidonia, Spain
              <br />
              VAT: ESB56841208
              <br />
              E-mail:{" "}
              <a href="mailto:contact@swatchvintage.nl">contact@swatchvintage.nl</a>
            </address>
          </div>

          <div className="footer-col">
            <h3><span className="footer-dot" aria-hidden="true" />STAY UPDATED</h3>
            <p>Get notified about newly listed used Swatches and special offers.</p>
            {done ? (
              <p className="newsletter-success" role="status">
                <CheckIcon width={17} height={17} /> Thank you — you&apos;re on the list. New arrivals coming to your inbox soon.
              </p>
            ) : (
              <form className="newsletter-form" onSubmit={subscribe}>
                <MailIcon width={17} height={17} />
                <label className="sr-only" htmlFor="newsletter-email">Enter your email</label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" aria-label="Subscribe">
                  <ArrowRightIcon width={18} height={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>©SwatchVintageNL {new Date().getFullYear()}</p>
          <span className="follow-shop">♡ Follow on shop</span>
          <div className="payment-strip" aria-label="Accepted payments and socials">
            <span className="pay-social"><FacebookIcon width={13} height={13} /></span>
            <span className="pay-social"><InstagramIcon width={13} height={13} /></span>
            {PAYMENTS.map((p) => (
              <span key={p} className="pay-badge">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
