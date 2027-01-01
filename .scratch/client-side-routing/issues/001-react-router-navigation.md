---
title: Replace the custom navigation layer with React Router
labels:
  - ready-for-agent
---

# Replace the custom navigation layer with React Router

**Status:** done

Implemented on branch `feat/react-router-navigation`.

## Problem Statement

The public site navigates through plain `<a href>` full-page loads: every internal click re-downloads and re-executes the whole JS bundle, resets all in-memory state, and relies on a hand-rolled routing layer — a pathname read once at app boot, a `parseRoute`/`pathForState` string serializer pair, and a manual `history.replaceState` canonicalization. The catalog browsing flow (landing → vertical → category → collection → product → related products) is exactly the kind of deep, link-heavy navigation where full reloads are most visible to visitors. The custom layer also has no real 404 handling (unknown paths silently render the homepage at the bogus URL) and its Back button relies on `document.referrer`, which breaks once navigations stop being full page loads.

## Solution

Move navigation to React Router (v7, declarative `BrowserRouter` + `Routes`). Internal links become `<Link>` client-side transitions — no reload, instant page swaps, preserved browser history semantics. Routes mirror the existing catalog taxonomy one-to-one, so every public URL stays identical. The typed route model (`RouteState`) and the `pathForState` URL builder survive as the `to` prop source; `parseRoute` and the boot-time pathname plumbing are removed. Scroll position, hash anchors, the Back button fallback, legacy locale-prefixed URL redirects, and canonicalization all keep working — now through router primitives instead of `window.location` reads.

## User Stories

1. As a visitor on the homepage, I want catalog links to transition without a full page reload, so that browsing feels instant.
2. As a visitor drilling into a vertical, category, collection, and product, I want each step to swap content client-side, so that I can explore the catalog without waiting for reloads.
3. As a visitor, I want the browser URL to always reflect the page I'm viewing, so that I can copy and share any catalog or product link.
4. As a visitor opening a shared deep link like `/catalog/vehicles/suv-crossovers/premium-suv/toyota-land-cruiser-2021`, I want the correct product page to render directly, so that shared links keep working.
5. As a visitor refreshing a deep catalog URL, I want the same page to reload correctly, so that refresh never breaks navigation.
6. As a visitor using the browser Back/Forward buttons, I want in-app history to work naturally, so that I can retrace my browsing path.
7. As a visitor on a catalog or product page, I want the header Back button to return me to my previous page, so that I can continue browsing where I left off.
8. As a visitor who landed directly on a catalog or product URL, I want the Back button to take me to the homepage instead of leaving the site, so that I am never stranded.
9. As a visitor navigating between pages, I want the page to scroll to the top on each navigation, so that I don't land mid-page from the previous scroll position.
10. As a visitor clicking a navbar or footer link like "Catalog" or "Contact", I want to reach that homepage section, so that anchor navigation keeps working from any page.
11. As a visitor on an unknown URL, I want to land on the homepage rather than a broken page, so that bad links degrade gracefully.
12. As a visitor with an old `/fr`, `/en`, or `/tr`-prefixed bookmark, I want to be redirected to the canonical language-free URL, so that legacy links keep working.
13. As a visitor, I want the site chrome (full navbar vs. minimal Back header, footer visibility) to match the page I'm on, so that the existing visual behavior is preserved exactly.
14. As a visitor using the language switcher, I want it to keep working as it does today, so that the English-only site is unaffected.
15. As a visitor with dark mode enabled, I want the theme to persist across client-side navigations, so that I don't lose my preference on every click.
16. As a maintainer, I want route definitions to be declarative and co-located, so that adding a future route doesn't require touching a hand-rolled parser.
17. As a maintainer, I want internal links typed against the catalog taxonomy, so that impossible URLs are caught at compile time.
18. As a maintainer, I want the existing feature and page components untouched, so that the migration carries zero content or layout risk.

## Implementation Decisions

- **Router**: React Router v7 via the unified `react-router` package, declarative mode — `BrowserRouter` wrapping the app entry, `Routes`/`Route` for matching. No data router, loaders, or actions: catalog data is local and synchronous, so they add complexity without payoff.
- **Route table**: flat, explicit routes that mirror the `RouteState` taxonomy one-to-one — home (`/`), catalog landing, catalog vertical, catalog category, catalog collection, and product (`/catalog/:vertical/:category/:collection/:product`). Optional-segment nesting is expressed as separate flat routes rather than nested `<Outlet>` trees, because every level renders the same catalog feature with different depth.
- **Params → props**: catalog and product page components read `useParams()` and pass slug values to the existing features, cast to the slug union types at the route boundary — the same trust level the old `parseRoute` casts had. Unknown slugs keep rendering the features' existing not-found states; no new validation layer is introduced.
- **`pathForState` survives** as the typed URL builder feeding `<Link to={...}>` and `to` props; `parseRoute`, the boot-time `window.location.pathname` read, and the `history.replaceState` canonicalization effect are deleted.
- **Chrome derivation**: the "back" vs "full" header chrome and footer visibility are derived from route matching inside the routed app layer (e.g., matching the catalog/product route patterns). `SiteShell` stays strictly prop-driven with no router hooks, so its existing static-markup and jsdom tests keep working unchanged.
- **Back button**: becomes router-aware. When the current location is not the session's initial history entry, it navigates back within app history; otherwise it falls back to the homepage link. The behavior is injected into the shell through props so the shell itself remains router-agnostic and testable.
- **Scroll management**: a small scroll component inside the router restores scroll-to-top on pathname changes and scrolls to the target element on hash changes, replacing the scroll behavior that full reloads used to provide for free.
- **Anchors**: navbar, footer, hero, and contact links that target homepage sections become `<Link>` elements carrying the hash (`/` + `#section`); the scroll component handles landing on the section.
- **Legacy locale prefixes**: `/:lang` and `/:lang/*` routes redirect (replace) to the canonical language-free path, preserving today's `parseRoute` prefix-stripping behavior for `/fr`, `/en`, `/tr` and any deeper prefixed URL.
- **Catch-all**: `*` redirects to `/` with replace. This intentionally changes today's behavior — an unknown path currently renders the homepage *at the bogus URL*; now it lands on the canonical `/`.
- **Language switcher**: untouched — it already persists via i18next + localStorage and reloads, which remains correct.
- **Hosting**: `vercel.json` already rewrites all paths to `index.html`; no infra change needed.
- **i18n**: unchanged — `getT()` follows i18next's current language; routes carry no language segment per the English-only canonical URL decision.

## Testing Decisions

- **Good tests assert external behavior**: which page content renders for a given URL, which chrome variant (full navbar vs. Back header) and footer visibility apply, where redirects land, and how the Back button behaves. No assertions on route config internals or component structure.
- **Primary seam (confirmed with the user)**: render the routed app inside `MemoryRouter` at various `initialEntries` and assert the rendered outcome — page markers, chrome, footer, and post-redirect location. One seam covers route matching, chrome derivation, redirects, and 404 behavior together.
- **Existing tests**: feature and shell test suites keep their assertions but wrap rendered trees in `MemoryRouter`, because `<Link>` requires a router context. `renderToStaticMarkup` output is unchanged (`<Link>` renders a plain `<a href>`), so most assertions carry over verbatim.
- **`navigation` module tests**: `pathForState` cases are kept (it still builds `to` strings); `parseRoute` cases are removed since the function no longer exists — route coverage moves to the routed-app seam.
- **Prior art**: `site-shell.test.tsx` (static markup assertions), `site-shell.dom.test.tsx` (jsdom interactions incl. mocked history), `navigation.test.ts` (pure route helpers), feature tests (`renderToStaticMarkup`).

## Out of Scope

- Data routers, loaders, actions, route-level code splitting or lazy loading.
- Any change to the URL scheme, catalog taxonomy, slug values, or page content/layout.
- Localized routes or language prefixes in URLs (English-only canonical URLs stay).
- A designed 404 page — unknown paths redirect home for now.
- Per-route SEO/meta management, SSR, or prerendering.
- React Router DevTools or router instrumentation.
- Changes to i18n, theme, contact, or catalog feature internals.

## Further Notes

- This is a behavior-preserving migration: every public URL, piece of content, and piece of chrome stays identical; only the navigation mechanism changes.
- Perceived performance improves because internal clicks stop paying full reload costs; there is no in-memory state today that could leak between routes, so nothing needs reset handling.
- The Back button's fallback logic must use router location state (initial-entry detection), not `document.referrer` — the referrer approach silently breaks under client-side navigation and was the main hidden coupling in the old design.
- If the site later gains filters, search, or pagination state in the URL, this migration is what makes that cheap — another reason to do it before the catalog grows further.
