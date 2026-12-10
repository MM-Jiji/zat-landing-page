---
title: English-only public shell with select-style language control
labels:
  - ready-for-agent
---

# English-only public shell with select-style language control

**Status:** ready-for-agent

## Problem Statement

ZAT.SOURCING's public site still presents a multilingual experience in the navbar and supporting copy, but the current launch direction is to keep the public site in English only until a future i18n pass is introduced. The language control in the navbar should also change appearance from a segmented button group to a select-style control, with EN shown as the default state. The current multilingual public surface creates unnecessary complexity for the launch version of the site and makes the navigation feel inconsistent with the desired English-only experience.

## Solution

Simplify the public shell so the visible experience is English only. Replace the navbar's current language toggle with a select-box style control that shows EN by default, keep the public navigation labels in English, and remove the translated public copy from the active experience. Preserve the overall public site structure and browsing flow, but make the public-facing language model a single English baseline that can be extended later when i18n is introduced.

## User Stories

1. As a first-time visitor, I want the public site to open in English by default, so that I can understand the company and browse immediately.
2. As a visitor, I want the navbar language control to look like a select box, so that the header feels more familiar and less like a language toggle.
3. As a visitor, I want EN to be the default visible language in the header, so that I can see the active site language at a glance.
4. As a visitor, I want the public navigation labels to be written only in English, so that I do not see mixed-language interface text.
5. As a visitor, I want the homepage, catalog, and product browsing flow to remain usable while the site is English only, so that the launch experience stays simple.
6. As a visitor, I want the site to stop surfacing translated UI labels that are no longer part of the launch plan, so that the experience stays consistent.
7. As a visitor, I want the language control to remain in the navbar, so that the location of the future i18n entry point stays predictable.
8. As a visitor, I want the navigation system to behave as an English-only public site, so that route labels and visible wording stay aligned.
9. As a content maintainer, I want one English baseline for the public copy, so that I do not have to maintain parallel translated content before the i18n rollout.
10. As a content maintainer, I want the public site to avoid locale-specific branching in the visible experience, so that updates stay simple and consistent.
11. As a future developer, I want the English-only release to leave a clean seam for i18n later, so that translated content can be added without redesigning the public shell.
12. As a future developer, I want the language control to be a stable place to reattach translation behavior later, so that the next translation pass has a familiar UX anchor.
13. As a visitor, I want the site to keep the same overall public structure after the change, so that I can still move through the brand, catalog, and contact paths normally.
14. As a visitor, I want all navigation and call-to-action text to remain readable in one language, so that the public site feels intentional rather than partially translated.
15. As a business stakeholder, I want the site to ship as English-only now and defer translation work, so that the launch version is focused and predictable.

## Implementation Decisions

- The public shell will present a select-style language control instead of a segmented button group.
- EN will be the default visible language in the header.
- The public-facing navigation and brand copy will be collapsed to a single English experience for this release.
- Translated public text will be removed from the active site surface rather than hidden behind language switching.
- The English-only experience should still preserve a clear place for future i18n work to reintroduce translation behavior later.
- The main change should concentrate around the public shell and shared navigation surface rather than spreading language-specific logic across many page modules.
- The browsing flow for the public site should remain intact while the visible language model is simplified.

## Testing Decisions

- Tests should verify visible behavior at the public shell level rather than internal implementation details.
- A good test will confirm that the navbar renders a select-style language control with EN selected by default.
- A good test will confirm that the public navigation text is English-only and does not surface translated labels in the launch experience.
- A good test will confirm that the public browsing flow still renders correctly with the simplified English baseline.
- The highest-value seam is the rendered public shell and its language control, because that is where the user-facing behavior changes.
- Existing navigation tests already cover route helpers, so the new tests should stay close to the user-visible output rather than duplicating lower-level path logic.

## Out of Scope

- Reintroducing full multilingual content now.
- Designing the future i18n architecture in detail.
- Translating the catalog or product data into additional languages for this release.
- Changing the public brand, catalog structure, or contact flow beyond the English-only simplification.
- Revisiting the later translation rollout plan itself.

## Further Notes

This change is intentionally a temporary English-only release state. The select-style language control is part of the desired public presentation, but the translation system itself is deferred to a later i18n effort.
