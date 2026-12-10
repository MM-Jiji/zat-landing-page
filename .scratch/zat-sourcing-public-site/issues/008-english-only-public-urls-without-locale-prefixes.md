---
title: English-only public URLs without locale prefixes
labels:
  - ready-for-agent
---

# English-only public URLs without locale prefixes

**Status:** ready-for-agent

## Problem Statement

ZAT.SOURCING's public site is now English-only, but the public URLs still carry language prefixes such as `/en` and legacy locale-prefixed routes like `/fr` and `/tr`. That creates an unnecessary language signal in the browser address bar and shareable links, even though the public experience no longer switches language. The result is a public site that looks English-only in the page content but still behaves like a multilingual site in its URLs.

## Solution

Remove language prefixes from the public URL structure entirely. The canonical public site should use language-free routes for the homepage, catalog, and product pages, while legacy locale-prefixed URLs should resolve to the same English content and land on the canonical language-free path. Keep the public site English-only, but make the browser URL match that reality so visitors see a single, stable route structure without locale noise.

## User Stories

1. As a first-time visitor, I want the public site to use clean language-free URLs, so that the address bar does not suggest a multilingual experience that no longer exists.
2. As a visitor, I want the homepage to live at a simple canonical URL, so that I can share and revisit it without language prefixes.
3. As a visitor, I want catalog pages to use the same URL structure regardless of language, so that the catalog feels like one English-only experience.
4. As a visitor, I want product detail pages to use stable language-free paths, so that bookmarked product links stay readable and consistent.
5. As a visitor, I want legacy `/en`, `/fr`, and `/tr` URLs to still work, so that old links do not break after the routing change.
6. As a visitor, I want legacy locale-prefixed URLs to land on the canonical English URL, so that the browser address bar reflects the new public URL structure.
7. As a visitor, I want internal navigation links to point directly at the canonical language-free paths, so that I do not see hidden locale prefixes while browsing.
8. As a visitor, I want the public site to stop encoding language in the URL, so that the routing matches the site's English-only content model.
9. As a returning visitor, I want copied links to remain clean and predictable, so that I can reuse them without carrying locale baggage.
10. As a content maintainer, I want one canonical public route structure, so that I do not have to maintain language-aware URL variants after the English-only rollout.
11. As a content maintainer, I want legacy locale-prefixed URLs to remain compatible, so that existing bookmarks and external references continue to work during the transition.
12. As a future developer, I want the routing layer to stop depending on a language segment, so that the public URL system is easier to understand and extend.
13. As a future developer, I want the public app shell to canonicalize routes without locale logic, so that English-only routing stays centralized and testable.
14. As a business stakeholder, I want the public URLs to match the English-only brand presentation, so that the site feels intentionally simplified rather than partially localized.
15. As a business stakeholder, I want the public site to preserve the existing content flow while removing locale prefixes, so that the simplification does not disturb browsing behavior.

## Implementation Decisions

- The canonical public route structure will no longer include a language segment in the pathname.
- The homepage, catalog, category, collection, and product routes will be rebuilt as language-free public paths.
- Legacy locale-prefixed URLs will be accepted as compatibility aliases and rewritten or redirected to the canonical language-free route.
- The route parsing and route-building logic will stop treating language as part of the public path state.
- The public app shell will canonicalize incoming paths to the language-free structure before rendering the visible page.
- Internal navigation links and contact entry points will use canonical public paths only.
- The English-only content model from the previous release remains unchanged; this change is only about URL structure and route compatibility.

## Testing Decisions

- Tests should verify the browser-visible URL behavior rather than internal implementation details.
- A good test will confirm that canonical public routes no longer contain a language prefix.
- A good test will confirm that legacy locale-prefixed URLs still resolve to the correct English page and canonical path.
- A good test will confirm that internal navigation links point to language-free routes throughout the public shell.
- A good test will confirm that route generation for homepage, catalog, and product pages produces the expected canonical paths.
- The highest-value seam is the route helper and public app canonicalization layer, because that is where URL language behavior is decided.
- Existing navigation tests are the closest prior art, since they already verify route parsing and path generation at the public routing seam.

## Out of Scope

- Reintroducing multilingual page content.
- Reintroducing a language switcher or any other language-selection UI.
- Redesigning the catalog or product content model.
- Changing the English copy itself beyond what is needed to remove language prefixes from URLs.
- Adding a full client-side routing framework if the current routing approach can support the canonical path change.

## Further Notes

This issue assumes the public site should remain English-only while the URL layer is simplified to a single canonical, language-free route structure. Legacy locale-prefixed URLs should remain compatible so external bookmarks and shared links do not break during the transition.
