---
title: Restore deep-linked public pages and audit navigation links on Vercel
labels:
  - ready-for-agent
---

# Restore deep-linked public pages and audit navigation links on Vercel

**Status:** ready-for-agent

## Problem Statement

A visitor can open the deployed ZAT.SOURCING homepage, but cannot reliably reach the other public pages in the Vercel deployment. Deep public routes such as the catalog, Vertical, Category, Collection, and Product pages currently return Vercel's 404 response instead of the app shell, so visitors cannot browse the catalog or open product details from the deployed site. The same routes work in the local development server, which makes the failure feel confusing: the buttons appear correct locally, but the production deployment does not serve the routes they point to.

## Solution

Make the deployed public site serve the single-page app shell for every canonical public route, then verify that every visitor-facing navigation action points to the correct destination. The homepage, catalog, Vertical, Category, Collection, and Product routes should all load successfully in production, whether the visitor clicks an internal button, refreshes the page, opens a shared link, or bookmarks a deep route. Internal navigation should keep using the canonical language-free URL structure, while WhatsApp and email actions should continue to open their external contact destinations.

The immediate release hypothesis is that the routing fix already exists locally but has not been published to the branch deployment uses: the local mainline contains a Vercel single-page-app fallback commit and is one commit ahead of the remote mainline, while the live deployment still returns 404 for deep routes. The first implementation step should therefore be to publish and redeploy the existing routing fix, then only change application links or deployment configuration if production verification still fails.

## User Stories

1. As a visitor, I want the deployed homepage to load successfully, so that I can enter the public site from the root URL.
2. As a visitor, I want the deployed catalog page to load successfully, so that I can browse ZAT.SOURCING's offer instead of seeing a host-generated 404.
3. As a visitor, I want every navigation button in the header to lead to the page it labels, so that I can trust the primary navigation.
4. As a visitor, I want the navbar brand mark to return me to the homepage, so that I always have a clear way back to the start of the site.
5. As a visitor, I want the Home navigation action to open the homepage, so that I can restart my browsing journey at any time.
6. As a visitor, I want the Catalog navigation action to open the catalog root, so that I can choose a Vertical before drilling deeper.
7. As a visitor, I want the Contact navigation action to take me to the contact section, so that I can make an Inquiry without searching for contact details.
8. As a visitor, I want the hero's primary call to action to open the catalog, so that the most prominent browsing path works in production.
9. As a visitor, I want the hero's secondary call to action to reach the contact area, so that I can contact ZAT.SOURCING directly from the first screen.
10. As a visitor, I want each Vertical card on the homepage to open that Vertical in the catalog, so that I can browse Building & Interior Materials separately from Vehicles.
11. As a visitor, I want the catalog root to present working Vertical entry points, so that I can begin category-first browsing without hitting a dead end.
12. As a visitor, I want each Category link inside a Vertical to open the correct Category page, so that I can narrow the catalog by product family.
13. As a visitor, I want each Collection link inside a Category to open the correct Collection page, so that I can browse related products together.
14. As a visitor, I want each Product card to open the correct Product detail page, so that I can evaluate a specific offer before making an Inquiry.
15. As a visitor, I want related-product links on a Product page to open their corresponding Product pages, so that I can continue comparing nearby offers.
16. As a visitor, I want back-to-vertical and back-to-category links to return me to the correct parent browse state, so that catalog navigation feels predictable.
17. As a visitor, I want browser refresh on a catalog deep link to reopen the same catalog state, so that I do not lose my place while browsing.
18. As a visitor, I want browser refresh on a Product detail URL to reopen the same Product page, so that I can review the offer without restarting from the homepage.
19. As a visitor, I want shared catalog and Product URLs to open correctly for another person, so that links can be sent in sales conversations.
20. As a visitor, I want bookmarked canonical public routes to keep working after deployment, so that saved links remain useful.
21. As a visitor using browser navigation, I want direct deep links to load the app shell rather than a Vercel error page, so that the public site behaves like a cohesive product.
22. As a visitor, I want contact buttons in the catalog and Product pages to continue opening WhatsApp or email, so that the Inquiry path is not broken by routing changes.
23. As a visitor, I want footer channel links to continue opening the intended contact destinations, so that the bottom of every page remains a valid contact path.
24. As a visitor, I want canonical language-free public URLs to remain unchanged, so that the deployment fix does not reintroduce locale prefixes or duplicate URL shapes.
25. As a content maintainer, I want internal links generated through the shared route logic, so that future catalog structure changes do not create inconsistent URLs.
26. As a maintainer, I want deployment routing verified at the production HTTP boundary, so that local-only success cannot hide a hosting regression again.
27. As a maintainer, I want the link audit to distinguish internal catalog navigation from external contact actions, so that WhatsApp and email links are not accidentally rewritten as app routes.
28. As a business stakeholder, I want buyers to reach the catalog and Product pages in the deployed site, so that public interest can become qualified Inquiries.
29. As a business stakeholder, I want production navigation to match the polished local experience, so that the deployed site feels credible and intentional.
30. As a future developer, I want the fix documented around a single routing seam, so that future hosting or link changes are easier to reason about.

## Implementation Decisions

- Treat this first as a production routing/release defect, not as a visual navigation defect.
- The public site remains a client-rendered single-page app with canonical language-free routes.
- The highest-priority implementation step is to publish the existing local Vercel fallback commit to the branch that Vercel builds and redeploy production, because the current local mainline is ahead of the remote mainline while the live deployment still 404s deep routes.
- Do not redesign the routing model, introduce hash-based URLs, or add a routing framework merely to work around the host 404.
- Preserve the centralized route-generation module as the source of truth for homepage, catalog, Vertical, Category, Collection, and Product paths.
- Preserve the shared public shell as the source of truth for header navigation destinations.
- Audit every internal visitor-facing navigation action across the shared shell, homepage entry points, catalog browsing states, Product detail pages, related products, and parent/back navigation.
- Audit contact actions separately from internal navigation: WhatsApp and email actions are external contact destinations and must not be rewritten to app routes.
- If the current fallback configuration still does not affect production after the correct commit is deployed, adjust the project-level Vercel deployment configuration so unmatched public document requests serve the app shell.
- The deployment fallback must apply to deep public document routes without preventing real static assets from being served normally.
- Do not create static placeholder pages for each catalog route; the catalog hierarchy is data-driven and should continue to resolve through the app shell.
- Do not change the English-only public URL decision or reintroduce locale prefixes while fixing deployment navigation.
- Do not expose public pricing or alter the Inquiry flow while fixing navigation.
- If any individual button points to the wrong canonical destination, correct it at the shared route-generation or shared-shell level rather than duplicating one-off paths across pages.
- Production verification is part of the implementation, not a manual afterthought: the work is not complete until the deployed site no longer returns host-generated 404 responses for canonical public routes.

## Testing Decisions

- A good test exercises external behavior rather than implementation details: real HTTP status and rendered page behavior, not whether a particular component happens to render an anchor element.
- The primary testing seam should be the deployed public HTTP/browser surface, because this bug only appears when hosting serves deep routes.
- The same seam should cover both direct deep-link loads and click-through navigation from the homepage, so the test proves that production serving and button destinations are correct together.
- A good production smoke test requests the homepage, catalog root, at least one Vertical route, one Category route, one Collection route, and one Product detail route, and asserts that each returns the app rather than a Vercel 404.
- A good browser-level smoke test clicks the primary internal navigation actions and asserts that the browser lands on the expected canonical public route with the expected page content.
- A good test confirms that the Contact action lands on the homepage contact section rather than a missing route.
- A good test confirms that WhatsApp and email actions remain external contact links and are not treated as failing internal routes.
- Existing navigation helper tests are prior art for canonical path generation and should remain green, but they are not sufficient regression coverage for this production-only defect.
- Existing Vercel configuration tests are prior art for checking the deployment contract, but they should be treated as supporting coverage rather than the primary proof because a configuration file can exist locally without being deployed.
- The regression loop should start red on the current production symptom: a deep catalog route returns a host-generated 404. It should turn green when that same route returns the app shell and renders catalog content.
- If automated production smoke testing cannot be run before release, the implementation should at least run against a Vercel preview deployment built from the same commit and configuration as production.

## Out of Scope

- Redesigning the visual appearance of the navbar, footer, hero, catalog cards, or Product pages.
- Reintroducing multilingual routing or locale-prefixed URLs.
- Adding or removing public languages.
- Changing the catalog content model, Verticals, Categories, Collections, or Product data except where needed to correct a broken link target.
- Adding a full client-side routing framework if the current single-page-app deployment fallback solves the production defect.
- Building server-rendered pages or static pages for every catalog route.
- Changing WhatsApp, email, or other contact-channel copy beyond what is needed to keep destinations correct.
- Adding public pricing or changing the Inquiry flow.
- Broad accessibility redesign of the navigation system, beyond not regressing existing link semantics during the audit.

## Further Notes

The live deployment currently returns HTTP 404 for deep public routes while the homepage returns HTTP 200. The local mainline already contains a Vercel single-page-app fallback commit, but that commit has not been published to the remote branch that deployment uses. This strongly suggests a release propagation failure rather than incorrect href generation. Still, the user-facing acceptance bar is broader than deploying one commit: every button that appears to navigate must be audited against its intended destination in production.

The preferred seam is intentionally the production or preview HTTP/browser surface. Lower-level route-helper and configuration tests are useful supporting signals, but they cannot catch the exact failure mode where the app works locally while Vercel serves a 404 for deep links.
