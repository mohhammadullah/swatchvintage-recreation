import { useState, type FormEvent } from "react";
import { BLOG_POSTS } from "../data";
import { ArrowRightIcon, CheckIcon, MailIcon } from "../components/icons";

/* ------------------------------- Contact ------------------------------- */

export function ContactPage() {
  const [sent, setSent] = useState(false);
  function submit(e: FormEvent): void {
    e.preventDefault();
    setSent(true);
  }
  return (
    <section className="page-wrap">
      <p className="eyebrow-red">WE&apos;RE HERE TO HELP</p>
      <h1 className="page-title">Contact Information</h1>
      <p className="page-lead">
        Questions about a watch, an order, or a strap? Reach the SwatchVintage team below — this
        form is part of the recreation and messages stay in your browser (demo).
      </p>
      <div className="contact-grid">
        <div className="info-card">
          <h2>Company Information</h2>
          <address>
            Cayman Kai S.L.
            <br />Calle Victoria 6
            <br />11170 Medina Sidonia, Spain
            <br />VAT: ESB56841208
          </address>
          <p>
            E-mail: <a href="mailto:contact@swatchvintage.nl">contact@swatchvintage.nl</a>
          </p>
          <p className="info-card-note">For the real store, email is the fastest way to reach support.</p>
        </div>
        {sent ? (
          <p className="form-success" role="status">
            <CheckIcon width={18} height={18} /> Thank you — your message has been recorded (demo). We usually reply within 1–2 business days.
          </p>
        ) : (
          <form className="checkout-form contact-form" onSubmit={submit}>
            <label>
              Your name
              <input required type="text" name="name" autoComplete="name" placeholder="Your name" />
            </label>
            <label>
              Email
              <input required type="email" name="email" autoComplete="email" placeholder="you@example.com" />
            </label>
            <label>
              Subject
              <select name="subject" defaultValue="Order question">
                <option>Order question</option>
                <option>A watch question</option>
                <option>Straps &amp; accessories</option>
                <option>Returns &amp; guarantee</option>
                <option>Something else</option>
              </select>
            </label>
            <label>
              Message
              <textarea required name="message" rows={5} placeholder="How can we help?" />
            </label>
            <button type="submit" className="btn-red">
              SEND MESSAGE <ArrowRightIcon width={14} height={14} />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

/* ------------------------------- Account ------------------------------- */

export function AccountPage({ mode }: { mode: "login" | "register" }) {
  const [done, setDone] = useState(false);
  const isRegister = mode === "register";
  function submit(e: FormEvent): void {
    e.preventDefault();
    setDone(true);
  }
  return (
    <section className="page-wrap page-wrap-narrow">
      <p className="eyebrow-red">MY ACCOUNT</p>
      <h1 className="page-title">{isRegister ? "Register" : "Log In"}</h1>
      <p className="demo-banner" role="note">
        Demonstration account for this recreation — no real account is created and no data leaves your browser.
      </p>
      {done ? (
        <p className="form-success" role="status">
          <CheckIcon width={18} height={18} />
          {isRegister ? "Welcome aboard — your demo account is ready." : "Welcome back — you are signed in (demo)."}
        </p>
      ) : (
        <form className="checkout-form" onSubmit={submit}>
          {isRegister && (
            <label>
              Full name
              <input required type="text" name="name" autoComplete="name" placeholder="Your name" />
            </label>
          )}
          <label>
            Email
            <input required type="email" name="email" autoComplete="email" placeholder="you@example.com" />
          </label>
          <label>
            Password
            <input required type="password" name="password" autoComplete={isRegister ? "new-password" : "current-password"} placeholder="••••••••" minLength={6} />
          </label>
          <button type="submit" className="btn-red checkout-submit">
            {isRegister ? "CREATE ACCOUNT" : "LOG IN"}
          </button>
        </form>
      )}
      <p className="account-switch">
        {isRegister ? (
          <>Already have an account? <a href="/account">Log in →</a></>
        ) : (
          <>New to SwatchVintage? <a href="/account?mode=register">Create an account →</a></>
        )}
      </p>
    </section>
  );
}

/* ------------------------------- Care guide ------------------------------- */

const CARE_CARDS = [
  {
    title: "Cleaning Your Swatch",
    text: "Wipe the case with a soft, dry microfibre cloth after wearing. For stubborn marks use a slightly damp cloth — never harsh chemicals, which can dull printed dials and graphics.",
  },
  {
    title: "Straps & Bands",
    text: "Rinse silicone and fabric straps with lukewarm water and mild soap, then air-dry before refitting. Keep leather straps away from water and condition them occasionally.",
  },
  {
    title: "Battery Care",
    text: "Every pre-owned watch ships tested with a new battery. If yours stops, replace the cell promptly — a depleted battery left for months can leak and damage the movement.",
  },
  {
    title: "Storage",
    text: "Store your Swatch dry and away from direct sunlight, ideally in its original box or a soft pouch. Rotation keeps straps from taking a permanent set.",
  },
];

export function CarePage() {
  return (
    <section className="page-wrap page-wrap-wide">
      <p className="eyebrow-red">SWATCH CARE</p>
      <h1 className="page-title">Swatch Care Guide</h1>
      <p className="page-lead">Simple care tips to keep your Swatch looking its best — for every watch in your collection.</p>
      <div className="info-cards-grid">
        {CARE_CARDS.map((c) => (
          <article key={c.title} className="info-card">
            <h2>{c.title}</h2>
            <p>{c.text}</p>
          </article>
        ))}
      </div>
      <p className="page-cta-row">
        <a className="btn-red" href="/collections/accessories">COMPLETE YOUR SWATCH</a>
        <a className="btn-outline-dark" href="/blogs/how-to-care-for-a-vintage-swatch">READ THE FULL GUIDE</a>
      </p>
    </section>
  );
}

/* ------------------------------- Accessories ------------------------------- */

export function AccessoriesContent() {
  return (
    <div className="collection-page">
      <div className="collection-head">
        <p className="eyebrow-red">STRAPS &amp; ACCESSORIES</p>
        <h1 className="page-title">Complete Your Swatch</h1>
        <p className="page-lead">
          Replacement straps, accessories and practical care guides — everything you need to
          complete, maintain and enjoy your collection.
        </p>
      </div>
      <div className="info-cards-grid">
        <article className="info-card">
          <h2>Replacement Straps</h2>
          <p>
            Fresh straps in multiple widths and colours for Gent, New Gent, Lady, Pop and Irony
            models — the fastest way to refresh a vintage watch.
          </p>
          <a href="/contact">Ask about straps →</a>
        </article>
        <article className="info-card">
          <h2>Swatch Care</h2>
          <p>Cleaning, battery and storage advice that keeps dials bright and straps supple for decades.</p>
          <a href="/swatch-care">Open the care guide →</a>
        </article>
        <article className="info-card">
          <h2>New in Box</h2>
          <p>Prefer everything unworn? Browse original Swatch watches in new, unworn condition.</p>
          <a href="/collections/new">Explore new in box →</a>
        </article>
      </div>
      <p className="collection-foot-note">
        Looking for a watch to strap? <a href="/collections/used-swatch">Browse used Swatches →</a>
      </p>
    </div>
  );
}

/* ------------------------------- Blogs ------------------------------- */

export function BlogsPage() {
  return (
    <section className="page-wrap page-wrap-wide">
      <p className="eyebrow-red">COLLECTOR STORIES</p>
      <h1 className="page-title">Blogs</h1>
      <p className="page-lead">Guides and stories from the vintage Swatch archive.</p>
      <div className="blog-grid">
        {BLOG_POSTS.map((post) => (
          <article key={post.slug} className="blog-card">
            <p className="blog-card-tag">{post.date}</p>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
            <a href={`/blogs/${post.slug}`}>
              Read more <ArrowRightIcon width={14} height={14} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export function BlogPostPage({ slug }: { slug: string }) {
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return <NotFoundContent path={`/blogs/${slug}`} />;
  return (
    <article className="page-wrap page-wrap-narrow blog-post">
      <p className="eyebrow-red">{post.date.toUpperCase()}</p>
      <h1 className="page-title">{post.title}</h1>
      {post.body.map((para, i) => (
        <p key={i} className="blog-para">{para}</p>
      ))}
      <p className="page-cta-row">
        <a className="btn-outline-dark" href="/blogs">← ALL POSTS</a>
        <a className="btn-red" href="/collections/used-swatch">BROWSE USED SWATCHES</a>
      </p>
    </article>
  );
}

/* ------------------------------- Policies ------------------------------- */

const POLICIES: Record<string, { title: string; intro: string; points: string[] }> = {
  "privacy-policy": {
    title: "Privacy Policy",
    intro: "How this recreation handles information — and the principles the original store follows.",
    points: [
      "This recreation is a front-end demonstration: forms (search, contact, account, checkout) never send data anywhere and nothing is stored server-side.",
      "The original store protects customer information with 256-Bit SSL Encryption at checkout.",
      "We only ever ask for the details needed to fulfil an order or answer a message — never for marketing lists you didn't join.",
    ],
  },
  "shipping-policy": {
    title: "Shipping Policy",
    intro: "Every watch ships inspected, tested with a new battery, and fully trackable.",
    points: [
      "Orders ship on time with tracking — you receive tracking details once your parcel is on its way.",
      "Every vintage Swatch is inspected and fitted with a fresh battery before it leaves.",
      "Shipping from Spain via tracked worldwide delivery; delivery times vary by destination and are confirmed at checkout on the real store.",
    ],
  },
  "refund-policy": {
    title: "Refund Policy",
    intro: "If something isn't right, talk to us first — most issues are fixable.",
    points: [
      "Every product includes fresh battery replacement and a 1-year guarantee, so movements are covered.",
      "If your watch arrives with a problem, contact support with photos and we will make it right or arrange the next steps.",
      "This page is a short summary for this recreation — the authoritative policy is the one published by the original store.",
    ],
  },
  "terms-of-service": {
    title: "Terms of Service",
    intro: "The ground rules for using this recreation and the original store.",
    points: [
      "This site is a visual recreation built for a recruitment assessment; it is not the SwatchVintage store and no real orders are processed here.",
      "Product photos and names are shown for identification; availability on the live store is confirmed there.",
      "Prices are shown in BDT (Tk) exactly as on the reference page.",
    ],
  },
  "order-support-center": {
    title: "Order Support Center",
    intro: "Need help with an order, a strap size, or a watch question?",
    points: [
      "Email us at contact@swatchvintage.nl with your order details and we will reply within 1–2 business days.",
      "Include your model code (for example GB111) — it lets us find your watch instantly.",
      "For quick questions, the contact form on this site collects the same details (demo — nothing is sent).",
    ],
  },
};

export function PolicyPage({ slug }: { slug: string }) {
  const policy = POLICIES[slug];
  if (!policy) return <NotFoundContent path={`/policies/${slug}`} />;
  return (
    <section className="page-wrap page-wrap-narrow">
      <p className="eyebrow-red">INFORMATION</p>
      <h1 className="page-title">{policy.title}</h1>
      <p className="page-lead">{policy.intro}</p>
      <ul className="policy-points">
        {policy.points.map((pt, i) => (
          <li key={i}><CheckIcon width={16} height={16} /> {pt}</li>
        ))}
      </ul>
      <div className="info-card policy-disclaimer">
        <p>
          <strong>Recreation summary.</strong> This page summarises the store&apos;s public
          commitments for demonstration purposes. For authoritative, current terms please refer
          to the original store at swatchvintage.nl.
        </p>
        <p className="policy-contact">
          <MailIcon width={16} height={16} /> Questions? <a href="/contact">Contact us →</a>
        </p>
      </div>
    </section>
  );
}

/* ------------------------------- 404 ------------------------------- */

export function NotFoundContent({ path }: { path: string }) {
  return (
    <section className="page-wrap">
      <p className="eyebrow-red">404</p>
      <h1 className="page-title">Page Not Found</h1>
      <p className="page-lead">
        “{path}” doesn&apos;t exist in this recreation. Head back to the archive and find your watch another way.
      </p>
      <p className="page-cta-row">
        <a className="btn-red" href="/">BACK TO HOMEPAGE</a>
        <a className="btn-outline-dark" href="/collections/used-swatch">BROWSE USED SWATCHES</a>
      </p>
    </section>
  );
}
