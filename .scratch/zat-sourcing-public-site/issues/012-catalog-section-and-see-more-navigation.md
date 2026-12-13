---
title: Route the Catalog nav item to a homepage catalog section with see-more links
labels:
  - ready-for-agent
---

# Route the Catalog nav item to a homepage catalog section with see-more links

**Status:** ready-for-agent

## Problem Statement

The navbar was reordered to Home → About → Catalog → Services → Our Process → Contact, but the Catalog item still navigates away to the catalog page. The intended behavior is a two-step journey: clicking Catalog in the navbar scrolls the visitor to a catalog section on the homepage that previews the two Verticals, and only from inside that section does the visitor click a "see more" action on one of the two categories to open the actual catalog page. Today the section does not exist, so the navbar jumps visitors straight out of the homepage narrative before they have seen the company's positioning.

## Solution

Add a catalog section to the homepage — between the About block and the Services section, matching the navbar order — that presents the two commercial Verticals (Building & Interior Materials and Vehicles). Rewire the navbar's Catalog item to scroll to this homepage section instead of linking directly to the catalog page. Inside the section, each Vertical exposes a "see more" action that opens the catalog browsing experience for that Vertical. This restores a product-browsing entry point on the homepage while keeping the in-page storytelling first and the catalog drill-down as a deliberate second step.

## User Stories

1. As a visitor, I want the Catalog navbar item to scroll me to a catalog section on the homepage, so that I stay in the page's narrative flow instead of being taken away immediately.
2. As a visitor, I want the catalog section to appear between About and Services, so that the homepage sections keep matching the navbar order.
3. As a visitor, I want the catalog section to preview the two Verticals, so that I can see at a glance that ZAT.SOURCING covers Building & Interior Materials and Vehicles.
4. As a visitor, I want a "see more" action on the Building & Interior Materials vertical, so that I can open its catalog when I want to browse that category.
5. As a visitor, I want a "see more" action on the Vehicles vertical, so that I can open its catalog when I want to browse that category.
6. As a visitor, I want each "see more" action to open the catalog page for that Vertical, so that I land directly in the relevant product family rather than a generic page.
7. As a visitor, I want the Catalog nav item to still work when I am on a non-homepage route (e.g. a Product page), so that I can always get back to the catalog entry point.
8. As a visitor, I want the navbar Catalog item and the homepage catalog section to stay in sync, so that the nav label always describes where it takes me.
9. As a visitor, I want the vertical previews to show each Vertical's label and summary, so that I understand what each category covers before opening it.
10. As a visitor, I want the vertical previews to include the category imagery, so that the catalog section stays visual rather than text-only.
11. As a visitor, I want the catalog section to read as a preview, not a full catalog, so that I am encouraged to continue into the real catalog page.
12. As a visitor, I want the hero's "Explore the catalog" CTA to keep working, so that the primary browsing path from the Home zone is preserved.
13. As a visitor, I want the catalog section to have a stable anchor id, so that the navbar link, shared links, and bookmarks keep working.
14. As a visitor, I want the anchored catalog section to land below the sticky header when scrolled to, so that its heading is not hidden.
15. As a visitor, I want the page order to remain Home → About → Catalog → Services → Our Process → Contact, so that scrolling the page mirrors reading the navbar left to right.
16. As a visitor, I want the catalog section to be localized like the rest of the page, so that no untranslated UI appears when switching languages.
17. As a visitor, I want clicking a vertical preview card (or its action) to feel like one clear step into that category, so that navigation stays predictable.
18. As a visitor, I want the Contact section to remain the last section, so that the Inquiry path still closes the page.
19. As a visitor, I want the Home zone's distinct landing treatment preserved, so that re-adding the catalog section does not dilute the hero's identity.
20. As a visitor, I want the catalog preview to be visually lighter than the Home zone, so that the page hierarchy stays intact.
21. As a maintainer, I want the "see more" links generated through the shared route helpers, so that catalog URLs stay canonical and language-free.
22. As a maintainer, I want the catalog section's copy kept in the central site copy model, so that section titles and CTA labels remain translatable and single-sourced.
23. As a maintainer, I want the navbar Catalog destination expressed as a homepage anchor, so that the two-step catalog journey is explicit in the shared shell.
24. As a maintainer, I want the previously pruned catalog copy fields restored or reintroduced cleanly, so that the new section does not re-add inline language ternaries.
25. As a business stakeholder, I want visitors to see both Verticals on the homepage before leaving it, so that the site's commercial range is visible even if they never reach the catalog page.
26. As a business stakeholder, I want a clear path from homepage to catalog to Inquiry preserved, so that the funnel is not broken by making Catalog an in-page section.

## Implementation Decisions

- The homepage regains a catalog section, inserted between the About block and the Services section, with a stable anchor id (`#catalog`) and the same scroll-margin treatment as the other anchored sections.
- The section presents the two Verticals as preview cards — label, summary, and existing vertical imagery — at a lighter visual weight than the Home zone.
- Each Vertical card carries a "see more" action that navigates to the catalog page for that Vertical, generated through the shared route-generation helper (the Vertical-scoped catalog state).
- The navbar's Catalog item changes from the catalog page URL to the homepage anchor (`/#catalog`), so the first click scrolls and the second click (see more) routes.
- The hero primary CTA keeps pointing to the catalog page; that deep link remains valid alongside the new in-page entry point.
- Section copy (section title, "see more" label, any header line) is restored/added to the central site copy model as `LocalizedText` — likely reinstating the pruned catalog fields — and rendered through `localize()`; no inline language ternaries.
- Page order becomes Home → About → Catalog → Services → Our Process → Contact, mirroring the navbar order the user set.
- Vertical preview cards should not duplicate the old heavyweight catalog-by-vertical layout; the design is a preview treatment consistent with the current page rhythm (the implementer may reuse the card/image structure at reduced weight).
- No new routes, no URL scheme changes, no catalog page modifications, no navbar visual redesign.

## Testing Decisions

- A good test exercises visible behavior: section order, anchor ids, and link destinations in the rendered output — not styling internals.
- The single seam stays the rendered homepage/public shell markup (Vitest + `renderToStaticMarkup`), the same seam as specs 010 and 011.
- Update the homepage feature tests: section order becomes home → about → catalog → services → process → contact; `id="catalog"` present; both vertical labels render; each vertical exposes a see-more link resolving to the vertical's canonical catalog path.
- Update the shared shell test: the Catalog nav item's href is `/#catalog` (homepage anchor), not the `/catalog` route.
- A good test confirms the see-more links are generated via the shared route helper output (i.e. they equal the canonical Vertical-scoped catalog path, e.g. the construction and vehicles catalog routes).
- A good test confirms "Catalog by vertical"-era expectations are gone and the new preview copy renders.
- Prior art: `src/features/homepage/homepage-feature.test.tsx`, `src/shared/layout/site-shell.test.tsx`, `src/shared/navigation.test.ts` (canonical path generation — the see-more hrefs should match `pathForState` output).

## Out of Scope

- Redesigning the catalog page, Vertical/Category/Collection/Product pages, or their routes.
- Changing the navbar's item set, labels, or visual styling beyond the Catalog href.
- Restoring the removed heavy catalog-by-vertical card layout verbatim.
- Reordering other navbar items or other homepage sections.
- Changes to the Inquiry flow, WhatsApp/email actions, or the language switcher.
- Mobile navigation (still hidden below `md` — pre-existing).

## Further Notes

Same single seam as previous specs: rendered homepage + shell markup. The catalog-by-vertical section was previously removed by the user (commit "Rearanging what IA done") — this spec reintroduces a catalog presence on the homepage deliberately, but as a lightweight preview behind the navbar anchor, not the old full section.

## Useful Links

- Shared public shell (navbar anchors)
- Homepage feature and its test file
- Shared navigation helpers (`pathForState`)
- Site copy model (`siteCopy`) and `verticals` data
- Spec 010 (anchor navigation), Spec 011 (home visual identity)
