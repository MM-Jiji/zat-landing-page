---
title: Reorder the homepage around the navbar and wire section anchors
labels:
  - ready-for-agent
---

# Reorder the homepage around the navbar and wire section anchors

**Status:** ready-for-agent

## Problem Statement

The public homepage already introduces ZAT.SOURCING, but its content flow does not yet mirror the ordering promised by the main navigation. The page needs a clearer sequence that matches the navbar and makes the visitor story easier to scan: first a concise bridge-between-markets detail block, then the Six service pillars, then the Export process in five steps, followed by the catalog and contact path. In addition, the Services and Our Process navigation items should take the visitor to the corresponding sections instead of behaving like placeholder links.

## Solution

Rework the homepage so its visible sections follow the same order as the navbar, and make the primary in-page navigation destinations real anchors on the public page. The first content block after the header should present the bridge-between-markets detail copy, including the headline "A bridge between markets" and the supporting explanation about sourcing in Turkey and across international markets. The Services nav item should scroll to the Six service pillars section, the Our Process nav item should scroll to the Export process in five steps section, and the rest of the homepage should continue in the same narrative order so the page reads top-to-bottom in the same sequence as the navigation.

## User Stories

1. As a visitor, I want the first content block after the header to explain ZAT.SOURCING's role as a bridge between markets, so that I understand the company before I start browsing.
2. As a visitor, I want to see the headline "A bridge between markets" immediately after the header, so that the homepage opens with a clear positioning statement.
3. As a visitor, I want the bridge-between-markets copy to explain sourcing, commercial communication, and export coordination, so that I quickly understand the service model.
4. As a visitor, I want the homepage sections to follow the same order as the navbar, so that the page feels predictable and easy to scan.
5. As a visitor, I want the Services nav item to lead to the Six service pillars section, so that I can jump directly to the company capabilities.
6. As a visitor, I want the Six service pillars section to be presented as a single destination, so that the Services link feels meaningful instead of generic.
7. As a visitor, I want each service pillar to be visible from the Services section, so that I can compare the offerings at a glance.
8. As a visitor, I want the Our Process nav item to lead to the Export process in five steps section, so that I can jump directly to the working model.
9. As a visitor, I want the Export process in five steps section to be directly reachable, so that I do not need to scroll through unrelated content first.
10. As a visitor, I want the page to move from introduction to services to process in a sensible sequence, so that I can understand ZAT.SOURCING in the same order the company wants to present itself.
11. As a visitor, I want the catalog-related content to appear after the introductory and explanatory sections, so that product browsing feels like the next step rather than the first step.
12. As a visitor, I want the contact section to remain available after the main content sections, so that I can make an Inquiry when I am ready.
13. As a visitor, I want the header navigation to describe real on-page destinations, so that clicking a label produces the section I expected.
14. As a visitor, I want in-page navigation to work from both mouse and keyboard interaction, so that the homepage remains easy to use for everyone.
15. As a visitor, I want the page flow to make the Services and Our Process links feel like shortcuts into the story, so that the navbar helps me explore instead of repeating generic links.
16. As a visitor, I want the page to present the business story before the operational details, so that the homepage feels structured and intentional.
17. As a visitor, I want the content hierarchy to be consistent with the navbar hierarchy, so that the visual order and the navigation order reinforce each other.
18. As a visitor, I want the homepage to feel like a guided introduction rather than a collection of unrelated blocks, so that the brand feels more polished and trustworthy.
19. As a visitor, I want the same section ordering to hold on small and large screens, so that the page remains understandable regardless of device size.
20. As a visitor, I want the Services and Our Process destinations to be stable anchors, so that shared links and bookmarks keep working.
21. As a visitor, I want the first section to explain what ZAT.SOURCING does before I see supporting detail, so that I can orient myself quickly.
22. As a visitor, I want the supporting detail copy to stay concise and readable, so that the homepage does not feel overloaded.
23. As a visitor, I want the section headings to make the page structure obvious, so that I can jump to the part I care about most.
24. As a visitor, I want the homepage to respect the navbar sequence while still preserving the brand's existing content, so that the change improves clarity without losing substance.
25. As a maintainer, I want the homepage order and the navbar order to stay aligned, so that future content changes do not reintroduce a mismatch.
26. As a maintainer, I want the Services and Our Process links to target the section identifiers used on the page, so that the navigation logic remains simple and easy to verify.
27. As a maintainer, I want the bridge-between-markets copy to live in the homepage content model, so that the intro can be updated without redesigning the whole shell.
28. As a maintainer, I want the section order to be expressed through the page composition itself, so that the narrative flow is obvious to future editors.
29. As a business stakeholder, I want visitors to see the company positioning before the service list, so that the homepage communicates value before detail.
30. As a business stakeholder, I want the Services and Our Process links to feel like real navigation, so that the site presents a professional, production-ready experience.

## Implementation Decisions

- The homepage will be reordered so its visible sections follow the navbar sequence instead of the current ad hoc arrangement.
- The first content block after the header will be the bridge-between-markets detail section, using the headline "A bridge between markets" and the supporting sourcing/export copy provided for this feature.
- The Services navigation target will point to the Six service pillars section.
- The Our Process navigation target will point to the Export process in five steps section.
- The page should preserve the existing public shell and contact paths while changing the internal flow of the homepage content.
- The catalog and contact areas should remain present, but they should come after the introductory, services, and process sections so the story reads in sequence.
- The navigation labels should map to actual in-page destinations rather than placeholder links.
- The homepage should continue to present ZAT.SOURCING as a single public site with a clear commercial narrative rather than as separate disconnected blocks.
- The implementation should keep the content model centralized enough that the section order can be reasoned about in one place.
- The bridge-between-markets block should be treated as a core homepage introduction, not as an optional decorative callout.
- The Services section should still represent the six service pillars as the canonical capability overview.
- The Our Process section should still represent the export workflow as the canonical five-step process overview.
- The change should not introduce new public routes or change the canonical public URL structure.

## Testing Decisions

- A good test exercises visible browser behavior: the page order a visitor sees and the anchor destinations they can activate.
- The highest seam should be the rendered homepage/public shell, because the defect is about visible content order and navigation targets rather than internal data shape.
- The main regression check should confirm that the first content block after the header is the bridge-between-markets detail section.
- A good test should confirm that the Services link lands on the Six service pillars section.
- A good test should confirm that the Our Process link lands on the Export process in five steps section.
- A good test should confirm that the homepage sections appear in the same order as the navbar story: introduction, services, process, catalog, contact.
- A good test should confirm that the existing public shell still renders the contact path and overall header structure normally after the reordering.
- Prior art for this repo is the existing rendered-shell coverage in the shared shell tests and the route-generation tests in the navigation suite.
- Prior art also exists in the site-data tests, which verify the commercial content model at a data level, but those tests are not enough on their own because this change is about page flow and anchor destinations.
- If a browser-level test is added, it should verify the public page as a visitor experiences it rather than asserting implementation details of section components.

## Out of Scope

- Redesigning the navbar visual treatment.
- Changing the brand identity, typography, or color palette.
- Rewriting the catalog hierarchy or product detail pages.
- Changing the public contact channels or Inquiry flow.
- Adding new public routes.
- Reworking the language switcher.
- Expanding the feature into a broader homepage redesign beyond the requested content order and anchor behavior.

## Further Notes

The desired seam for this work is intentionally high: the rendered homepage and its in-page anchors. That keeps the spec focused on what visitors can actually experience and avoids spreading the change across multiple lower-level abstractions unless an implementation detail truly requires it.

## Useful Links

- Shared public shell
- Homepage feature and content composition
- Shared navigation helpers
- Site copy and commercial content model
