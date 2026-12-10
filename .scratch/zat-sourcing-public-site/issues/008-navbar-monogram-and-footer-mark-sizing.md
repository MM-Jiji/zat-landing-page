---
title: Use the monogram in the navbar and rebalance brand mark sizing in the footer
labels:
  - ready-for-agent
---

# Use the monogram in the navbar and rebalance brand mark sizing in the footer

**Status:** ready-for-agent

## Problem Statement

ZAT.SOURCING's shared public shell currently uses the full logo treatment in the navbar and a larger monogram in the footer. The header brand area feels heavier than it should for the launch experience, and the footer monogram does not yet have the right visual weight relative to the surrounding content. The brand presentation needs a cleaner hierarchy: a compact monogram in the navbar and a better-sized monogram in the footer, while keeping the site recognizable and aligned with the rest of the public shell.

## Solution

Update the shared public shell so the navbar uses the brand monogram instead of the full logo mark, and tune the brand mark sizing in both the navbar and footer for a more balanced layout. Keep the brand name and surrounding navigation structure intact, preserve the home-link behavior, and make the brand presentation feel lighter and more intentional across the public site.

## User Stories

1. As a visitor, I want the navbar to use the compact brand monogram, so that the header feels cleaner and less visually crowded.
2. As a visitor, I want the navbar brand mark to remain clickable, so that I can always return to the homepage from the top of the site.
3. As a visitor, I want the navbar monogram to be sized appropriately for the header, so that the logo does not compete with the navigation actions.
4. As a visitor, I want the footer to keep a recognizable brand mark, so that the page still feels branded at the bottom of the screen.
5. As a visitor, I want the footer monogram to be resized for better balance, so that the footer branding feels proportionate to the text and contact content around it.
6. As a visitor, I want the brand mark treatment to feel consistent across the public shell, so that the header and footer read as part of the same design system.
7. As a visitor, I want the brand area to remain legible on different screen sizes, so that the logo treatment still works on mobile, tablet, and desktop.
8. As a visitor, I want the navbar to keep its existing navigation links and language controls, so that only the brand presentation changes.
9. As a visitor, I want the footer to keep its existing contact and channel sections, so that the branding adjustment does not disrupt the page structure.
10. As a visitor, I want the brand mark to remain visually distinct from the brand name text, so that the site identity is still clear even with a smaller icon.
11. As a visitor, I want the logo sizing to avoid awkward spacing or crowding, so that the header and footer feel polished.
12. As a visitor, I want the public shell to feel intentional and production-ready, so that the brand presentation supports trust in the company.
13. As a brand stakeholder, I want the navbar to favor the monogram over the full wordmark, so that the top-level branding feels lighter while still recognizable.
14. As a brand stakeholder, I want the footer brand mark to be tuned independently from the navbar mark, so that each part of the page can match its own layout needs.
15. As a brand stakeholder, I want the shell to keep the same overall structure after the logo adjustment, so that the change stays focused on presentation rather than navigation behavior.
16. As a maintainer, I want the brand mark presentation to stay centralized in the shared shell, so that future visual adjustments can be made in one place.
17. As a maintainer, I want the brand mark sizing to be easy to verify visually, so that I can confirm the header and footer are balanced after design changes.
18. As a maintainer, I want the logo treatment to remain accessible through meaningful alt text, so that the change does not reduce usability for assistive technology users.
19. As a future designer, I want a clear header/footer brand-mark pattern, so that later spacing or sizing refinements can build on the same shell structure.
20. As a business stakeholder, I want the public site branding to look refined on first load, so that the launch experience feels trustworthy and deliberate.

## Implementation Decisions

- The shared public shell will own the brand mark presentation for both the navbar and footer.
- The navbar will switch from the full logo mark to the monogram mark.
- The header brand mark size will be reduced or otherwise tuned to better fit the sticky navigation layout.
- The footer monogram will also be resized so it visually matches the weight of the footer's text and contact content.
- The brand name text and surrounding layout should stay in place unless spacing needs to shift to support the new mark sizes.
- The home-link behavior of the brand area should be preserved.
- The navigation controls, language control, and footer content blocks should remain unchanged apart from any spacing required by the new mark sizes.
- The change should stay localized to the shared shell rather than spreading brand-mark decisions across individual pages.
- The visual result should feel lighter in the header and more proportionate in the footer without changing the public site's overall structure.

## Testing Decisions

- Tests should verify visible behavior at the shared shell level, not implementation details of individual image elements.
- A good test will confirm that the navbar renders the monogram treatment instead of the full logo mark.
- A good test will confirm that the navbar brand area still links back to the homepage.
- A good test will confirm that the footer monogram uses the updated size treatment and still appears within the existing footer brand block.
- A good test will confirm that the surrounding navigation and footer content continue to render normally after the brand mark change.
- The highest-value seam is the rendered shared shell, because that is where both brand marks appear together and where the user-visible change is concentrated.
- Existing shared tests already cover pure data and navigation helpers, so the new test should stay at the public shell seam instead of duplicating lower-level asset or route logic.
- If a lightweight render helper is introduced to make the shell easier to verify, the test should exercise that helper through the same public shell output a visitor sees.

## Out of Scope

- Redesigning the ZAT.SOURCING logo system beyond the navbar and footer brand marks.
- Changing the site's color palette, typography, or navigation labels.
- Reworking the language switcher, contact buttons, or route structure.
- Updating other pages to use the monogram unless they already flow through the shared shell.
- Rebranding the company identity or introducing a new mark family.
- Revisiting the broader launch design system beyond this logo-size adjustment.

## Further Notes

This is a focused public-shell polish issue. The desired seam is the shared shell itself, because that concentrates both brand-mark changes in one place and keeps verification close to the user-visible experience.

## Useful Links

- Shared public shell
- Brand asset set
- Existing shared navigation tests
