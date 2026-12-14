/* Minimal History-API router — no external dependency. */

export type Route =
  | { name: "home" }
  | { name: "product"; id: string }
  | { name: "collection"; slug: string }
  | { name: "search"; query: string }
  | { name: "finder"; year: number | null }
  | { name: "cart" }
  | { name: "checkout" }
  | { name: "contact" }
  | { name: "account"; mode: "login" | "register" }
  | { name: "care" }
  | { name: "blogs" }
  | { name: "blog"; slug: string }
  | { name: "policy"; slug: string }
  | { name: "notfound"; path: string };

export const NAVIGATE_EVENT = "app:navigate";

export function parseRoute(fullPath: string): Route {
  const [pathPart, queryPart = ""] = fullPath.split("?");
  const params = new URLSearchParams(queryPart);
  const segments = pathPart.split("/").filter(Boolean);

  if (segments.length === 0) return { name: "home" };

  const [first, second] = segments;

  if (first === "product" && second) {
    return { name: "product", id: decodeURIComponent(second) };
  }
  if (first === "collections" && second) {
    return { name: "collection", slug: decodeURIComponent(second) };
  }
  if (first === "search") {
    return { name: "search", query: params.get("q") ?? "" };
  }
  if (first === "swatch-finder") {
    const y = Number(params.get("year"));
    return { name: "finder", year: Number.isFinite(y) && y > 0 ? y : null };
  }
  if (first === "cart") return { name: "cart" };
  if (first === "checkout") return { name: "checkout" };
  if (first === "contact") return { name: "contact" };
  if (first === "account") {
    return { name: "account", mode: params.get("mode") === "register" ? "register" : "login" };
  }
  if (first === "swatch-care") return { name: "care" };
  if (first === "blogs") {
    return second ? { name: "blog", slug: decodeURIComponent(second) } : { name: "blogs" };
  }
  if (first === "policies" && second) {
    return { name: "policy", slug: decodeURIComponent(second) };
  }

  return { name: "notfound", path: pathPart };
}

export function currentPath(): string {
  return window.location.pathname + window.location.search;
}

/** Navigate internally without a full page reload. */
export function navigateTo(path: string): void {
  if (path === currentPath()) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  window.history.pushState({}, "", path);
  window.dispatchEvent(new Event(NAVIGATE_EVENT));
}

export function routeTitle(route: Route): string {
  switch (route.name) {
    case "home": return "Used Swatches | SwatchVintage";
    case "product": return "Swatch Watch | SwatchVintage";
    case "collection": return "Collection | SwatchVintage";
    case "search": return "Search | SwatchVintage";
    case "finder": return "Swatch Finder by Year | SwatchVintage";
    case "cart": return "Cart | SwatchVintage";
    case "checkout": return "Checkout | SwatchVintage";
    case "contact": return "Contact | SwatchVintage";
    case "account": return "Account | SwatchVintage";
    case "care": return "Swatch Care | SwatchVintage";
    case "blogs": return "Blogs | SwatchVintage";
    case "blog": return "Blog | SwatchVintage";
    case "policy": return "Information | SwatchVintage";
    case "notfound": return "Page Not Found | SwatchVintage";
  }
}
