---
title: Add a Cosmetics catalog vertical with a homepage preview card
labels:
  - ready-for-agent
---

# Add a Cosmetics catalog vertical with a homepage preview card

**Status:** ready-for-agent

## Problem Statement

The public site presents two catalog verticals — Building & Interior Materials and Vehicles — both on the homepage preview grid and on the catalog landing page. ZAT.SOURCING also sources cosmetic products, but visitors have no way to discover that range: there is no cosmetics card on the homepage and no cosmetics vertical anywhere in the catalog. A visitor interested in cosmetics cannot browse the offering or start an inquiry from a dedicated vertical page.

## Solution

Introduce a third catalog vertical, **Cosmetics**, end to end:

- The shared catalog content model gains a `cosmetics` vertical slug, with at least one category, one collection, and a small set of products (at least one featured) so the vertical page renders meaningful content.
- The catalog landing page automatically lists the new vertical alongside the existing two, using the provided `cos.webp` asset as its image.
- The homepage catalog preview grid gains a third card for Cosmetics using `cos.webp`, laid out three cards across on large screens, with the same card design, numbering, and "see more" CTA pattern as the existing cards.
- All new labels, summaries, intros, category/collection/product copy, and attribute labels/values are added to the English locale file; French and Turkish continue to fall back to English per the existing i18n setup.

The visitor sees a third preview card on the homepage, can open the Cosmetics vertical page, browse its categories and featured products, and reach product detail pages and contact actions exactly like the other verticals.

## User Stories

1. As a visitor, I want to see a Cosmetics card in the homepage catalog section, so that I know ZAT.SOURCING sources cosmetic products.
2. As a visitor, I want the Cosmetics card to show a relevant product image, so that the preview feels specific to cosmetics rather than generic.
3. As a visitor, I want the Cosmetics card to show a clear label and short summary, so that I understand what the vertical covers before clicking.
4. As a visitor, I want the three homepage catalog cards to sit side by side on desktop, so that the section still looks balanced and intentional.
5. As a visitor, I want the Cosmetics card numbered "03" like the other cards, so that the preview sequence stays consistent.
6. As a visitor, I want the Cosmetics "see more" action to take me to the cosmetics catalog vertical, so that I can explore the full offering.
7. As a visitor, I want the catalog landing page to list Cosmetics as a third vertical card, so that I can reach it even without the homepage.
8. As a visitor, I want the cosmetics vertical page to show its label and intro copy, so that I understand the sourcing context.
9. As a visitor, I want to see at least one cosmetics category on the vertical page, so that the page is not empty and I can drill down.
10. As a visitor, I want to see cosmetics collections inside a category, so that I can browse the range the same way as in other verticals.
11. As a visitor, I want to see featured cosmetics products on the vertical page, so that I have concrete items to inspect.
12. As a visitor, I want cosmetics product cards to render with title, attributes, and image like other products, so that the catalog feels consistent.
13. As a visitor, I want to open a cosmetics product detail page, so that I can review its attributes and contact ZAT.SOURCING about it.
14. As a visitor, I want the WhatsApp and email product-inquiry actions to work from cosmetics products, so that I can request pricing or availability.
15. As a visitor, I want related-products suggestions on a cosmetics product page to stay within the cosmetics vertical, so that recommendations are relevant.
16. As a visitor, I want the "no public pricing" note to appear on the cosmetics vertical page, so that I understand the inquiry-based sales model.
17. As a visitor on mobile, I want the homepage catalog cards to stack cleanly, so that the third card does not break the layout.
18. As a visitor using a shared link, I want `/catalog/cosmetics`-style URLs to resolve directly, so that deep links and refreshes work.
19. As a maintainer, I want the cosmetics vertical declared in the shared site-data module, so that all catalog surfaces pick it up from one source.
20. As a maintainer, I want cosmetics copy keyed under `catalogData` in the English locale, so that it follows the existing slug-derived translation convention.
21. As a maintainer, I want new attribute ids added to the shared attribute labels/values maps, so that product attributes render localized text rather than raw ids.
22. As a maintainer, I want the homepage preview to keep using its existing card component structure, so that the change is a content addition, not a redesign.
23. As a maintainer, I want the cosmetics product images to reuse the provided asset until dedicated photography exists, so that the feature ships without blocking on new assets.
24. As a maintainer, I want existing tests updated to cover three verticals, so that regressions in the preview grid or catalog model are caught.
25. As a business stakeholder, I want cosmetics represented alongside construction and vehicles, so that the site's commercial range is accurately presented.

## Implementation Decisions

- The vertical slug is `cosmetics` and is added to the `VerticalSlug` union in the shared site-data module. Because `CatalogKind` is derived from `VerticalSlug` and routes are slug-driven, `/catalog/cosmetics` and deeper category/collection/product URLs work through the existing navigation code with no routing changes.
- A new `CatalogVertical` entry is appended to the `verticals` array with `image: "/assets/cos.webp"`. The provided photo is acceptable for the catalog picker card (it already uses `aspect-4/3 object-cover`); no new SVG icon is required for this ticket.
- The homepage preview keeps its current implementation shape: `catalogPreviewSlugs` gains `"cosmetics"` and `catalogPreviewImages` gains `cosmetics: "/assets/cos.webp"`. The map type is keyed by the preview slugs tuple, so both must be updated together. Card numbering is derived from the array index and will render "03" automatically.
- The homepage catalog grid changes from `lg:grid-cols-2` to `lg:grid-cols-3` so the three cards sit side by side on large screens; smaller breakpoints keep stacking.
- Taxonomy minimum: at least one new `CategorySlug` (recommended: a skincare- or care-oriented category such as `skincare`), at least one new `CollectionSlug` under it, and at least one new `ProductSlug` marked `featured: true` so the vertical landing view is not empty. A small catalog (1 category, 1–2 collections, 2–3 products) is sufficient; the exact taxonomy can follow the sourcing brief but every slug must have complete copy.
- Every new category, collection, product, and vertical requires entries under `catalogData.verticals`, `catalogData.categories`, `catalogData.collections`, `catalogData.products` in the English locale file, including `label`, `summary`, and (for verticals) `intro`, matching the existing key shape.
- Product attributes continue to use the id-based pattern (`{ label: "<id>", value: "<id>" }`); any new label or value ids must be added to `catalogData.attributes.labels` / `catalogData.attributes.values`.
- Cosmetics product records may reuse `/assets/cos.webp` as their `image` until dedicated product photography is provided.
- No public pricing is introduced; cosmetics products follow the same inquiry-only model as existing products.
- Only the English locale file exists; `getT` already falls back to English for `fr` and `tr`, so no new locale files are added.

## Testing Decisions

- A good test exercises rendered or lookup behavior at an existing seam: the shared site-data module, the rendered homepage feature, or the rendered catalog feature — never internal data structure details beyond what those seams already expose.
- `site-data.test.ts` is the seam for the content model: assert `getVertical("cosmetics")`, `getCategoriesForVertical("cosmetics")`, `getFeaturedProducts("cosmetics")`, and related-product/category/collection lookups return the new records and keep existing verticals unaffected.
- `homepage-feature.test.tsx` is the seam for the preview grid: update the existing catalog-preview test to expect three cards, the Cosmetics label/summary, `/assets/cos.webp`, and a see-more link resolving to the canonical cosmetics catalog route via `pathForState`. This follows the existing `renderToStaticMarkup` prior art in that file.
- `i18n/index.test.ts` covers the locale fallback convention; add or extend an assertion that the new `catalogData.*.cosmetics` keys resolve in English and fall back for other languages, matching existing patterns.
- If no catalog-feature render test exists, add one at the rendered `CatalogPageFeature` seam asserting the cosmetics vertical page renders its intro, categories, and featured products — mirroring the homepage test approach rather than introducing a new test harness.
- `navigation.test.ts` should cover the cosmetics slug in route parsing/serialization if the existing parametrized cases make that cheap; the slug-driven router likely needs no code change, so this is verification, not new behavior.
- Tests assert user-visible output (labels, images, hrefs, rendered sections), not implementation details like array ordering internals.

## Out of Scope

- Dedicated cosmetics product photography or new catalog SVG icons; `cos.webp` is the only required asset.
- Additional locales (French, Turkish); English fallback already covers them.
- Pricing, stock, or checkout functionality.
- Changes to the existing construction and vehicles verticals, products, or copy.
- Redesign of the homepage catalog section, catalog page layout, or product card component.
- Real supplier data entry at scale; a minimal seed catalog is enough for this ticket.
- Navigation/menu restructuring beyond what the new vertical automatically produces.

## Further Notes

- Domain vocabulary follows `GLOSSARY.md`: the site is organized into catalog **verticals**, each with **categories**, **collections**, and **products**; copy lives in the locale file under `catalogData` keyed by slug.
- The homepage preview cards and the catalog landing page are separate surfaces fed by the same model; updating `site-data` plus the homepage preview constants covers both.
- `cos.webp` lives at `public/assets/cos.webp` and is served as `/assets/cos.webp`.

## Useful Links

- `.scratch/zat-sourcing-public-site/issues/004-catalog-content-model-for-construction-and-vehicles.md` — original catalog model
- `.scratch/zat-sourcing-public-site/issues/012-catalog-section-and-see-more-navigation.md` — homepage catalog section behavior
- `.scratch/zat-sourcing-public-site/issues/013-catalog-section-hardcoded-assets-and-copy.md` — prior homepage card iteration
- `src/shared/site-data.ts` — verticals/categories/collections/products model
- `src/features/homepage/homepage-feature.tsx` — preview grid and `catalogPreviewImages`
- `src/i18n/locales/en.json` — `catalogData` copy and attribute maps
- `public/assets/cos.webp` — provided cosmetics card image
