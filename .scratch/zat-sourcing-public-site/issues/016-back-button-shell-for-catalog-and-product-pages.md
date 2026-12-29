---
title: Replace the site navbar with a back button on catalog and product pages
labels:
  - ready-for-agent
---

# Replace the site navbar with a back button on catalog and product pages

**Status:** done

Implemented on branch `feat/back-button-shell`.

## Problem Statement

Visitors reach catalog and product pages from the homepage ("Explore the catalogue", "See more") and then browse deeper through verticals, categories, collections, and products. On all of these pages the full site navbar is still shown, which pulls the visitor back toward homepage sections instead of letting them retrace the catalog path they came from. There is no obvious "go back" affordance in the header.

## Solution

Give catalog and product pages a minimal chrome: the header shows a single **Back** button instead of the logo, primary nav, language switcher, theme toggle, and mobile menu. The Back button uses the browser history so it returns the visitor to wherever they came from (homepage or a previous catalog/product page), with a fallback to the homepage for direct/deep-linked visits.

Footer behavior differs by route:

- **Catalog pages** (catalog landing, vertical, category, collection): the existing footer stays unchanged.
- **Product pages**: the footer is hidden, so the page ends after the product content and inquiry section.
- **Homepage**: unchanged — full navbar and footer as today.

The Back button label is localized through the existing i18n setup (English locale; other locales fall back to English).

## User Stories

1. As a visitor arriving from the homepage catalog section, I want a Back button in the header, so that I can return to the homepage without hunting for the Home nav link.
2. As a visitor browsing a vertical page, I want the Back button to use my browser history, so that I return to the exact page I came from.
3. As a visitor who opened a catalog URL directly, I want the Back button to still take me somewhere useful, so that I am not stranded (fallback to the homepage).
4. As a visitor on a product page, I want a Back button that returns me to the catalog page I came from, so that I can continue browsing related offers.
5. As a visitor on a product page, I want no footer, so that the page stays focused on the product and the inquiry action.
6. As a visitor on any catalog page, I want the footer to remain, so that I can still reach contact info and social links.
7. As a visitor, I want the Back button to be clearly labeled and keyboard/screen-reader accessible, so that it is usable like any other navigation control.
8. As a visitor, I want the Back button to keep the site's visual style (brand colors, button styling), so that the minimal header still feels like ZAT.SOURCING.
9. As a visitor using a narrow screen, I want the Back button to remain visible and usable, so that mobile browsing is not degraded by the removed navbar.
10. As a visitor on the homepage, I want the navbar and footer unchanged, so that the main entry experience is untouched.

## Implementation Decisions

- The routing layer already distinguishes `home`, `catalog`, and `product` route kinds. The app shell receives enough information to pick a chrome variant per route kind; no router changes are needed.
- The shared site shell gains a variant mode (working name: "back" chrome) in which the header renders only a Back button — no monogram/logo, no primary nav, no language switcher, no theme toggle, no mobile navigation sheet. The skip-to-content link and `<main id="content">` landmark are preserved.
- The shell also gains a footer visibility flag: footer renders for `home` and `catalog` routes, and is omitted for `product` routes.
- The Back button is a client-side control that calls `window.history.back()`; when there is no usable in-app history entry (direct load / deep link), it falls back to navigating to `/`. Implementation detail left to the builder (e.g. a small dedicated component or an `onClick` handler), but the observable contract is: history first, home as fallback.
- A new i18n key (e.g. `common.back` or `nav.back`) provides the button label in `en.json`; French/Turkish continue to fall back to English per the existing i18n behavior.
- Existing in-page "Back to vertical / category" links inside the catalog feature are unchanged — they are section-level navigation, not the header chrome.

## Testing Decisions

- Good tests assert external behavior only: which chrome (navbar vs. back button) and footer are rendered for each route kind, the Back button's label and accessible name, and its history/fallback behavior. No assertions on internal component structure.
- The primary seam is the shared site shell: its existing test suites (static-markup tests and jsdom DOM tests alongside the shell) are extended to cover the new chrome variant and footer flag. Prior art: `site-shell.test.tsx` (renderToStaticMarkup assertions on header/footer content) and `site-shell.dom.test.tsx` (jsdom click interaction for the mobile sheet).
- The app-level wiring (route kind → chrome variant) is verified through the shell props; a lightweight assertion that catalog/product routes request the back chrome may be added where the app composition is already testable, but no new test harness is required.

## Out of Scope

- Changing catalog or product page content, layouts, or in-section navigation links.
- Changing the homepage chrome.
- Adding a real client-side router or changing the URL scheme.
- French/Turkish translations for the new Back label (English fallback is the established pattern).
- Persisting "where the visitor came from" beyond browser history (no referrer tracking or breadcrumbs).

## Further Notes

- The site is a static multi-page-style app: navigation uses plain `<a href>` full navigations, so `history.back()` returns to the previously loaded page including scroll position as the browser handles it.
- Because direct visits to `/catalog/...` are possible (shared links), the home fallback for the Back button is required, not optional.
