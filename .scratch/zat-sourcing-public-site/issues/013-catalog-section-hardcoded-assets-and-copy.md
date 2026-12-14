---
title: Hardcode the homepage catalog cards with direct assets and local copy
labels:
  - ready-for-agent
---

# Hardcode the homepage catalog cards with direct assets and local copy

**Status:** ready-for-agent

## Problem Statement

The homepage catalog section currently reads its two preview cards from shared catalog data. That keeps the section flexible, but it is not the right fit for the current implementation request: the two homepage cards need to stay visually identical while using the provided local assets directly and keeping the card-specific copy local to this page. The section should continue to present Building & Interior Materials and Vehicles in the same layout and hierarchy, but the images and copy used by those cards should come from the homepage implementation itself rather than from a shared data file.

## Solution

Refactor the homepage catalog section so the two preview cards are declared directly in the page feature, using the provided `img3.webp` and `img4.webp` assets for the respective cards. Keep the existing card design, spacing, border treatment, typography, and destination links unchanged, while hardcoding the card text used in this section locally so it no longer depends on the shared catalog data model for these homepage previews.

The result should still read as the same catalog preview section the visitor sees today, but the card content should be page-owned and explicit: one card for Building & Interior Materials and one card for Vehicles, each with its matching asset and its own hardcoded supporting text and action copy.

## User Stories

1. As a visitor, I want the homepage catalog section to look the same as it does today, so that the page’s visual hierarchy does not change while the implementation is simplified.
2. As a visitor, I want the Building & Interior Materials card to use its dedicated image, so that the preview feels specific to that vertical.
3. As a visitor, I want the Vehicles card to use its dedicated image, so that the preview feels specific to that vertical.
4. As a visitor, I want the two catalog cards to remain in the same order, so that the homepage narrative stays predictable.
5. As a visitor, I want the card headings to remain clear and readable, so that I can still identify each vertical at a glance.
6. As a visitor, I want the card supporting copy to remain present, so that the preview still explains what each vertical covers.
7. As a visitor, I want the “see more” actions to keep working, so that I can continue into the catalog from either preview card.
8. As a visitor, I want the “public pricing hidden” note to remain in place, so that the section continues to signal the site’s sales model.
9. As a visitor, I want the catalog section to keep its current spacing and frame treatment, so that it still feels like part of the same design system.
10. As a visitor, I want the images to remain visually integrated with the card layout, so that the section still feels polished and intentional.
11. As a visitor, I want the section to remain localized in the broader page flow, so that it still fits between the homepage’s other sections.
12. As a visitor, I want the homepage to continue using the same catalog preview anchor, so that any internal links or bookmarks still land in the same place.
13. As a maintainer, I want the homepage catalog card content to live directly in the homepage feature, so that this preview can be tuned without depending on shared catalog data.
14. As a maintainer, I want the card imagery to be referenced explicitly, so that the homepage preview does not silently change when shared catalog assets change.
15. As a maintainer, I want the card copy to be hardcoded in one place, so that the homepage preview can be edited without chasing shared translation or catalog records.
16. As a maintainer, I want the design to stay stable while the content source changes, so that this refactor does not alter the intended visual treatment.
17. As a maintainer, I want the catalog section to remain easy to reason about, so that the homepage preview is self-contained.
18. As a maintainer, I want the direct asset choice to be obvious in the page implementation, so that future updates can swap the images deliberately.
19. As a maintainer, I want the homepage catalog section to preserve its current action destinations, so that the browsing flow is not affected by the data-source change.
20. As a business stakeholder, I want the homepage to keep presenting the two commercial verticals clearly, so that visitors still understand the company’s range at a glance.
21. As a business stakeholder, I want the homepage preview to feel deliberate rather than generic, so that the visual storytelling supports the brand.
22. As a business stakeholder, I want the same polished design to remain intact, so that the change stays focused on content ownership rather than visual redesign.
23. As a future developer, I want the homepage catalog cards to be explicitly defined, so that the section is easier to maintain when the surrounding catalog model evolves.
24. As a future developer, I want the homepage preview to be decoupled from shared catalog content, so that changes to the broader catalog do not accidentally ripple into the homepage.
25. As a future developer, I want the page to preserve the current card structure, so that the implementation can still be compared against the existing design with minimal friction.
26. As a future developer, I want the section to keep its existing design tokens and utility classes, so that the refactor remains a content change rather than a styling change.
27. As a future developer, I want the homepage catalog preview to be localized only where the page already expects it, so that the implementation does not introduce unnecessary new abstractions.
28. As a visitor using a shared link to the homepage, I want the same catalog preview to render consistently, so that the page does not depend on external content state.
29. As a visitor, I want the section to continue feeling like a curated preview, so that I am encouraged to explore the full catalog page afterward.
30. As a maintainer, I want the homepage catalog section to keep using the same test seam, so that the refactor is verified through the rendered homepage output.

## Implementation Decisions

- The homepage catalog section stays on the homepage and keeps the same visual design, spacing, hierarchy, and CTA destinations.
- The two preview cards are no longer sourced from the shared catalog list for this section; they are defined directly in the homepage implementation.
- The card assets are explicitly assigned: Building & Interior Materials uses `img3.webp`, and Vehicles uses `img4.webp`.
- The card text used in this section is hardcoded locally in the page implementation rather than pulled from the shared data file.
- The homepage section should preserve the existing card structure and styling tokens so the refactor does not read as a redesign.
- The section should continue to expose the same public navigation path into the catalog page from each card.
- This change is limited to the homepage catalog section; the shared catalog data model, other catalog surfaces, and the rest of the homepage should remain unchanged unless they are already part of the same card layout.
- If any localized or helper-driven text is still needed for surrounding homepage sections, it should stay where it already belongs; only the homepage catalog card content is being hardcoded here.

## Testing Decisions

- A good test exercises rendered homepage behavior: the right images, headings, summary text, and link destinations appear in the catalog section.
- The highest-value seam is the rendered homepage feature output, because that is where the user-visible catalog cards live and where the content-source change is observable.
- The test should assert that the Building & Interior Materials card renders `img3.webp` and the Vehicles card renders `img4.webp`.
- The test should assert that the catalog section still contains the same visible labels and action copy that the visitor expects to see.
- The test should assert that the card links still resolve to the same catalog destinations as before.
- Prior art exists in the homepage feature tests, which already verify section order, anchors, and catalog card behavior through rendered markup.
- The test should avoid implementation details such as whether the content came from a shared array or from local literals; it should only verify the rendered page behavior.

## Out of Scope

- Redesigning the catalog cards, spacing, typography, or color treatment.
- Changing the broader homepage section order.
- Reworking the shared catalog content model or the downstream catalog pages.
- Introducing a new data abstraction for the homepage preview cards.
- Changing the homepage hero, services, process, or contact sections.
- Changing the navigation or routing structure.
- Adding new catalog cards beyond the two existing homepage previews.
- Altering the design of the catalog page itself or the product browsing flow beyond these homepage preview cards.

## Further Notes

The desired seam is the homepage catalog section itself, because it is the only surface whose content source should change while its presentation stays the same. The work should stay focused on the homepage feature and should not spread into the shared catalog data unless a future task explicitly asks for that broader refactor.

## Useful Links

- Homepage feature and catalog section implementation
- Homepage feature tests
- Shared catalog data model used by the broader site
- Provided homepage assets: `img3.webp` and `img4.webp`
