---
title: Give the Home hero a distinct visual identity from the About block
labels:
  - ready-for-agent
---

# Give the Home hero a distinct visual identity from the About block

**Status:** ready-for-agent

## Problem Statement

The homepage now opens with the hero (the Home destination) followed by the "A bridge between markets" About block, the Six service pillars, the Export process in five steps, and Contact. But the Home hero and the About block currently read at the same visual altitude: both are text-forward sections inside the same plain container rhythm, so a visitor landing on the page cannot immediately tell which zone is "home" — the site's front door — and which is supporting editorial content. The catalog-by-vertical section has also been removed from the homepage, so the Home zone now carries the full burden of orienting the visitor and routing them toward the catalog through its calls to action.

## Solution

Reorganize the design between the Home zone and the rest of the page so the Home section is unmistakably the landing area: it should feel like the site's opening stage — visually heavier, more immersive, and clearly separated from the About block that follows it — while the About block and every later section read as secondary content zones. The hero's calls to action (Explore the catalog, Contact us) remain the primary routing out of the Home zone now that the catalog-by-vertical section no longer appears on the homepage. Section order stays as the user arranged it: Home (hero) → About → Services → Our Process → Contact.

## User Stories

1. As a visitor, I want the top of the page to look like a landing zone, so that I immediately recognize I am at the site's entry point.
2. As a visitor, I want the Home section to have its own visual treatment distinct from the About block, so that I can tell where "home" ends and supporting content begins.
3. As a visitor, I want the Home section to feel more prominent than the sections below it, so that the page has a clear visual hierarchy.
4. As a visitor, I want the About block to read as a distinct second zone rather than a continuation of the hero, so that "A bridge between markets" is understood as the company's positioning statement.
5. As a visitor, I want a clear visual boundary between the Home hero and the About block, so that scrolling feels like moving between named destinations, not through one undifferentiated column.
6. As a visitor, I want the hero's calls to action to remain the most prominent actions on the page, so that I always know how to reach the catalog or make an Inquiry from the Home zone.
7. As a visitor, I want the Home section to keep its eyebrow, headline, supporting copy, CTAs, and stats, so that the redesign strengthens rather than removes the existing content.
8. As a visitor, I want the Home section to anchor the navbar's Home destination, so that clicking Home in the navbar lands on the hero zone.
9. As a visitor, I want the About block to keep the "A bridge between markets" headline and its sourcing/export body copy, so that the positioning message is preserved in its new position.
10. As a visitor, I want the Services, Our Process, and Contact sections to continue below the About block unchanged in order, so that the page narrative stays predictable.
11. As a visitor, I want the page's main heading to live in the Home hero, so that the document structure matches the visual order — home first, about second.
12. As a visitor, I want the About block heading to read as a section-level title below the page's main heading, so that the heading hierarchy stays sensible for assistive technology.
13. As a visitor, I want the visual difference between Home and About to hold on mobile and desktop, so that the landing-zone identity survives responsive layout.
14. As a visitor, I want the Home zone's distinctiveness to come from layout, background, and spacing rather than a jarring color change, so that the page still feels like one coherent brand.
15. As a visitor, I want the hero showcase card and its imagery to remain part of the Home zone, so that the first impression keeps a visual element, not text alone.
16. As a visitor, I want the transition from Home to About to feel intentional — for example through contrast in background, spacing, or framing — rather than looking like a missing section divider.
17. As a visitor, I want the navbar's anchor targets (home, about, services, process, contact) to still scroll to the correct zones after the redesign, so that in-page navigation keeps working.
18. As a visitor, I want no catalog-by-vertical section on the homepage anymore, so that the page stays focused on positioning, services, process, and contact — with the catalog reached through the navbar or hero CTA.
19. As a visitor, I want scroll-linked sections to land cleanly below the sticky header, so that anchored destinations are not partially hidden.
20. As a visitor, I want the Home redesign to preserve the localized copy in all supported languages, so that nothing user-facing regresses in fr/en/tr.
21. As a maintainer, I want the Home visual identity expressed through the homepage feature's own composition, so that the change stays localized and does not spread into the shared shell.
22. As a maintainer, I want the About block to remain a clearly separate section element with its own anchor, so that the nav destination and the visual separation stay aligned.
23. As a maintainer, I want the homepage tests updated to the new section order and the removal of the embedded catalog section, so that the suite reflects the intended page, not the old arrangement.
24. As a business stakeholder, I want the first screen to feel like a confident brand landing, so that ZAT.SOURCING makes a credible first impression.
25. As a business stakeholder, I want the catalog reachable in one click from the Home zone, so that removing the embedded catalog section does not bury the product browsing path.

## Implementation Decisions

- The hero section is the Home zone and carries `id="home"`; it is the first section on the page and the target of the Home navigation concept.
- The Home zone gets a distinct visual treatment that separates it from the About block: candidate treatments include a differentiated background (e.g. a muted/gradient band or full-bleed tint), increased vertical presence (e.g. near-viewport-height landing feel), or framed composition — the implementer picks the lightest treatment that makes Home unmistakably the landing zone while staying within the existing design system (tokens, palette, spacing scale, shadcn components).
- The About block stays a separate section with `id="about"`, visually lighter than the Home zone, presenting the slogan eyebrow, "A bridge between markets" headline, and bridge body copy.
- Heading semantics follow the visual order: the hero headline is the page's `<h1>` again (Home is now first); the About headline returns to `<h2>`. Exactly one `<h1>` on the page.
- The catalog-by-vertical section stays removed from the homepage; the catalog is reached via the navbar Catalog item and the hero's primary CTA. Unused catalog-related copy fields (catalog section title, explore CTA, etc.) may remain in the content model for reuse or be pruned — the implementer's choice, kept consistent.
- Section order on the homepage: Home (hero) → About → Services → Our Process → Contact. All anchored sections keep their scroll-margin treatment so targets clear the sticky header.
- The navbar's Home item keeps pointing at the homepage root; the hero's `id="home"` additionally supports `/#home` deep links. No navbar visual changes.
- Copy stays centralized in the site copy model with fr/en/tr `LocalizedText`; no new inline language ternaries.
- No new public routes and no changes to the canonical language-free URL structure.

## Testing Decisions

- A good test exercises visible behavior: the rendered homepage's section order, anchor ids, and heading levels — not CSS implementation details.
- The single seam remains the rendered homepage/public shell markup (Vitest + `renderToStaticMarkup`), the same seam used for the previous spec.
- Update the existing homepage feature tests to assert the new order: `id="home"` zone first, then `#about`, `#services`, `#process`, `#contact`; and that "Catalog by vertical" no longer renders on the homepage.
- A good test confirms the hero headline renders as the page's `<h1>` and the About headline as `<h2>`.
- A good test confirms the Home zone carries a distinguishing treatment (asserted at the level of a distinguishing class/wrapper or structural marker, not pixel values).
- Prior art: `src/features/homepage/homepage-feature.test.tsx` (section order + anchors), `src/shared/layout/site-shell.test.tsx` (nav anchor hrefs) — both should be extended or corrected, not replaced with a different style.
- The suite currently fails on the old expectations (catalog section present, about-first order); the red suite is the regression baseline — it should go green against the new arrangement.

## Out of Scope

- Changing the navbar items, labels, or visual treatment.
- Restoring the catalog-by-vertical section on the homepage.
- Redesigning Services, Our Process, or Contact sections.
- Changing the site palette, typography scale, or adding a new design-system token family.
- Touching catalog pages, product pages, routing, or the Inquiry flow.
- Visual redesign of the footer.

## Further Notes

The seam is unchanged: rendered homepage markup. The difference between Home and About should be achieved inside the homepage feature's composition — do not leak landing-zone styling into the shared shell. The current failing tests document the pre-change expectations and should be rewritten to the new order rather than deleted.

## Useful Links

- Homepage feature and its test file
- Shared public shell (navbar anchors)
- Site copy model (`siteCopy`)
- Spec 010 — homepage order and anchor navigation
