---
title: ZAT.SOURCING public site V1
labels:
  - ready-for-agent
---

## Problem Statement

ZAT.SOURCING needs a modern public website that presents the brand clearly, explains the export process, and turns product interest into qualified contact through WhatsApp or email. The current experience is too static for the real business: the catalog must support two commercial verticals, the site must work in French, English, and Turkish, and the public catalog must remain free of pricing while still making it easy for a visitor to explore products and contact the team.

## Solution

Build a multilingual public showcase for ZAT.SOURCING with a modern hero, brand storytelling, export-process content, service pillars, and a hierarchical interactive catalog. The catalog should start with vertical selection, then category and collection browsing, then product detail pages with related products and clear contact actions. Product data should live in typed static files in the repo for V1, with stable slugs and localized content in FR / EN / TR. WhatsApp remains the primary contact path, with email always available as a secondary contact method. Prices stay hidden everywhere on the public site.

## User Stories

1. As a first-time visitor, I want to understand what ZAT.SOURCING does within a few seconds, so that I can trust the company and continue browsing.
2. As a visitor, I want to see a modern, premium hero that combines brand positioning with a direct call to action, so that the site feels credible and commercial from the start.
3. As a visitor, I want the homepage to present the company story, export process, service pillars, and catalog entry points, so that I can understand both the brand and the offer in one visit.
4. As a visitor, I want the site to open in my language automatically when possible, so that I can read it without extra effort.
5. As a visitor, I want to change the language manually at any time, so that I can switch between French, English, and Turkish whenever I need to.
6. As a visitor, I want language-specific URLs, so that I can share and revisit pages in a stable language context.
7. As a visitor, I want to choose a product vertical before drilling into categories, so that the catalog stays easy to scan.
8. As a visitor, I want to browse the Building & Interior Materials vertical separately from the Vehicles vertical, so that the two business lines do not feel mixed together.
9. As a visitor, I want to browse category-first and then collection-first product groupings, so that I can move through the catalog in a structured way.
10. As a visitor, I want product cards to show only the essential public information, so that the grid remains clean and readable.
11. As a visitor, I want product cards to show a title, category, image, short excerpt, and contact action, so that I can decide whether to open the product.
12. As a visitor, I want product detail pages to provide more context, so that I can evaluate a product before contacting the company.
13. As a visitor, I want related products on the product detail page, so that I can continue exploring similar offers without starting over.
14. As a visitor, I want the catalog to support Construction products and Vehicles with different attributes, so that each vertical can be represented accurately.
15. As a visitor, I want Vehicle products to be described with vehicle-specific information such as brand, model, year, engine, mileage or condition, and media, so that I can judge relevance quickly.
16. As a visitor, I want Construction products to be described with construction-specific information such as dimensions, finishes, usage, and media, so that I can compare options accurately.
17. As a visitor, I want the site to hide all public prices, so that the public experience stays focused on inquiry and qualification.
18. As a visitor, I want a prominent WhatsApp contact action on every product, so that I can start a direct conversation immediately.
19. As a visitor, I want an email contact action available everywhere the site offers contact, so that I have an alternative contact path.
20. As a visitor, I want the contact action to reference the product I am viewing, so that the inquiry feels specific and useful.
21. As a visitor, I want the public catalog to work without an admin area, so that the company can maintain it through structured repository data in V1.
22. As a visitor, I want the site to remain consistent across FR, EN, and TR, so that the brand feels coherent even when the language changes.
23. As a returning visitor, I want stable slugs and stable product identifiers, so that bookmarked pages and future contact flows keep working.
24. As a buyer in a destination market, I want the site to communicate export coordination clearly, so that I can understand how ZAT.SOURCING supports delivery.
25. As a buyer, I want the export process explained in five steps, so that I know what happens after I contact the company.
26. As a buyer, I want the service pillars explained in plain language, so that I can understand the value ZAT.SOURCING provides beyond product listing.
27. As a buyer, I want the catalog to feel like a curated commercial showcase rather than a generic ecommerce shop, so that the brand keeps its sourcing and export identity.
28. As a buyer interested in a specific product, I want the contact flow to lead me to WhatsApp or email instead of checkout, so that I can request a quote or start a conversation directly.
29. As a buyer, I want the catalog taxonomy to mirror the real business verticals, so that the site reflects the actual offer instead of a simplified placeholder structure.
30. As the ZAT.SOURCING team, we want to maintain the catalog in typed static data files for V1, so that content updates stay simple and a future CMS can be added without changing the public model.
31. As the ZAT.SOURCING team, we want all public content to be localized in FR, EN, and TR, so that we can serve the main customer and partner audiences without duplicating the site.
32. As the ZAT.SOURCING team, we want the public site to avoid exposing suppliers, internal pricing, or back-office sourcing details, so that the showcase stays clean and commercially controlled.
33. As the ZAT.SOURCING team, we want the site to support growth in the catalog without changing the public structure, so that adding new Construction or Vehicle products remains predictable.
34. As the ZAT.SOURCING team, we want the homepage to prioritize the catalog after the hero, so that visitors can reach product discovery quickly.
35. As the ZAT.SOURCING team, we want the public site to remain a showcase in V1 rather than a transactional platform, so that scope stays focused and maintainable.

## Implementation Decisions

- The public site will be a single brand experience with a modern split hero that combines brand positioning and immediate contact-driven discovery.
- The route structure will be language-aware and stable, with language prefixes for shareable URLs and persistent language preference in the browser experience.
- The homepage will lead into a vertical-first catalog journey rather than a global search experience.
- The catalog will use a shared base product model with explicit Construction and Vehicles subtypes.
- The catalog will store product data in typed static files in the repository for V1.
- The public catalog will expose only stable identifiers, localized labels, images, excerpts, and contact actions; it will not expose public prices.
- The catalog hierarchy will be Vertical → Category → Collection → Product.
- Product detail pages will include related products to support continued browsing.
- Vehicles will support vehicle-specific attributes such as brand, model, year, engine, mileage or condition, and media.
- Building & Interior Materials will support construction-specific attributes such as dimensions, finishes, usage, and media.
- Localized public content will cover FR, EN, and TR for the visible UI, including catalog labels, CTA text, and institutional copy.
- WhatsApp will be the primary contact path, and email will always remain visible as a secondary contact path.
- The contact experience will reference the currently viewed product and the current language.
- No admin experience will be built for V1; content will be maintained directly in structured project data.
- No public search will be implemented in V1.
- The catalog will not include checkout, payment, cart, or quote workflow beyond contact initiation.
- The public site will emphasize the export process and service pillars as part of the corporate showcase.

## Testing Decisions

- Test external behavior at the application shell and route level rather than internal implementation details.
- Test the catalog as a user would experience it: vertical selection, category browsing, product detail display, related products, and contact actions.
- Test locale behavior through rendered output and URL behavior, not by asserting hidden state.
- Test the WhatsApp and email contact actions as observable links or generated destinations, not as implementation internals.
- Test that no public price is rendered anywhere in the catalog UI.
- Test that localized labels and content switch with the active language.
- Test that the product model renders the correct subtype-specific fields for Construction and Vehicles.
- There is no existing feature-test prior art in this repo; the first tests should anchor the public experience at the highest stable seam available.

## Out of Scope

- Admin dashboards or content-management workflows
- Authentication, roles, or permissions
- Checkout, cart, payment, invoicing, or order placement
- Public pricing of any kind
- Global catalog search in V1
- Supplier-facing portals
- Inventory synchronization with external systems
- Lead qualification beyond opening WhatsApp or email
- Analytics dashboards or CRM integration
- A full back-office sourcing system
- Motorsports, motorcycles, or other vehicle families not currently in scope

## Further Notes

- The working vocabulary for this feature should follow the project glossary.
- The spec assumes the highest useful seam is the public application shell and route tree, with typed data as the main content seam.
- The issue is ready for implementation under the local markdown tracker.
- The current repo is still a Vite/React template, so the first implementation step will likely replace the placeholder app shell with the public showcase structure.
