---
title: i18n integration with English locale file
labels:
  - ready-for-agent
---

# i18n integration with English locale file

**Status:** ready-for-agent

## Problem Statement

ZAT.SOURCING's public site is English-only today, but its translatable copy is scattered across the codebase in three different shapes: a bespoke `LocalizedText`/`localize()` model embedded in the catalog data module, inline `language === "fr" ? ... : language === "tr" ? ... : ...` ternaries inside feature components, and hardcoded English strings in the site shell. There is no single place a translator or maintainer can open to review or edit the English copy, and there is no standard i18n layer that French and Turkish translations can plug into later.

## Solution

Introduce a standard i18next-based localization layer with per-locale JSON message files under a dedicated i18n module. In this first step, only the English locale file is created and it becomes the single source of truth for **all** user-facing copy on the public site — navigation, footer, homepage, catalog browsing, product pages, contact messages, and the entire catalog content model (verticals, categories, collections, products, attributes, process steps, service pillars). The site keeps rendering English only; French and Turkish locale files are added in a later step and will fall back to English until they exist. The catalog's structural data (slugs, relationships, images, ordering, featured flags) stays in TypeScript and references message keys instead of carrying inline translations.

## User Stories

1. As a site maintainer, I want every user-facing string on the public site to live in a single English locale file, so that I can review and edit the copy in one place.
2. As a site maintainer, I want catalog content (vertical labels, summaries, product titles, descriptions, attributes) to live in the same English file as the UI chrome, so that no copy is hidden inside component code.
3. As a visitor, I want the site to keep rendering in English exactly as it does today, so that the i18n refactor introduces no visible regression.
4. As a future translator, I want a clear key structure in the English file, so that I can produce French and Turkish files that mirror it key-for-key.
5. As a future translator, I want missing French or Turkish keys to fall back to English, so that a partially translated locale never shows blank text.
6. As a visitor contacting ZAT.SOURCING, I want WhatsApp and email messages to be generated from the same message catalog, so that outreach copy stays consistent and translatable.
7. As a developer, I want a typed `Language` model (`en`, `fr`, `tr`) to remain the source of truth for supported languages, so that routing, the language switcher, and i18n resources stay aligned.
8. As a developer, I want components to resolve copy through one lookup function keyed by the existing `language` prop, so that the current prop-driven architecture is preserved without a global React context migration.
9. As a developer, I want the bespoke `text()`, `localize()`, and `LocalizedText` helpers removed once copy moves to messages, so that there is exactly one localization mechanism in the codebase.
10. As a developer, I want catalog structural data (slugs, vertical/category/collection relationships, image paths, featured flags) to remain strongly typed in TypeScript, so that type safety is not lost by moving copy into JSON.
11. As a developer, I want inline `language ===` ternaries eliminated from feature components and shared components, so that adding a language never requires editing JSX conditionals.
12. As a developer, I want the i18n module initialized once at app startup with English resources and English fallback, so that lookups are synchronous and work in server-rendered test markup.
13. As a tester, I want existing render tests to keep passing against English output, so that the refactor is proven behavior-preserving.
14. As a tester, I want a test that verifies every message key referenced by the code exists in the English file, so that a missing key is caught before it ships.
15. As a tester, I want a test that verifies interpolation in contact messages (product title, reference) still produces the expected WhatsApp/email text, so that dynamic copy is covered.
16. As a business stakeholder, I want the English copy to be finalized and editable in one file before translation work starts, so that translators work from approved source text.
17. As a future developer, I want the i18n setup to make adding `fr.json` and `tr.json` a drop-in operation with no component changes, so that the second phase of this work is trivial.
18. As a visitor, I want accessibility strings (aria labels, skip link, alt text decisions) to come from the message catalog where they are language-dependent, so that screen readers get consistent localized labels later.
19. As a maintainer, I want the language switcher to keep working against the `Language` type even though only English is active, so that re-enabling language routing later does not require UI changes.
20. As a developer, I want product and catalog lookups (`getProduct`, `getVertical`, etc.) to keep their current signatures, so that feature components need minimal changes beyond swapping `localize(...)` calls for message lookups.

## Implementation Decisions

- Add `i18next` as a dependency. Use i18next's core API (`getFixedT` / a thin wrapper) rather than `react-i18next` context providers, because the codebase is prop-driven (`language` is passed down from `App` through pages to features) and tests render components via `renderToStaticMarkup`.
- Create an i18n module (e.g. `src/i18n/`) that:
  - Imports the English messages JSON as the initial bundled resource.
  - Initializes i18next once with `lng: "en"`, `fallbackLng: "en"`, and `supportedLngs` derived from the existing `Language` type / `languages` constant.
  - Exposes a lookup helper (e.g. `getT(language)` returning a fixed `t` function, plus optionally a `useT(language)` hook memoized on `language`) so components resolve copy synchronously.
  - Loads `fr.json` / `tr.json` resources lazily or statically in a later step; until then, any non-English request falls back to English.
- Create `src/i18n/locales/en.json` containing **all** user-facing copy, organized by namespace: `common` (buttons, labels, skip link, aria labels), `nav` (primary nav links, mobile navigation strings), `footer` (quick links, company links, copyright, contact details that are language-dependent), `home` (hero, about/bridge, catalog preview, services intro, process intro, contact section), `catalog` (catalog index, vertical/category/collection browsing states, empty/not-found states, pricing note), `product` (product page chrome, not-found states, related products, no-public-price note), `contact` (WhatsApp/email message templates), and `catalogData` (verticals, categories, collections, products, attributes, process steps, service pillars).
- `site-data.ts` keeps its structural role: slug union types, `languages`, `Language`, `isLanguage`, catalog arrays with slugs/images/relationships/featured flags/ordering, and the `get*`/`getProductsFor*`/`getFeaturedProducts`/`getRelatedProducts` helpers. Translatable fields (`label`, `summary`, `intro`, `title`, `excerpt`, `description`, `status`, attribute label/value, process step and service pillar text) are replaced by i18n message keys (e.g. a `labelKey`/`titleKey` convention or a per-slug key path under `catalogData`).
- Remove `text()`, `localize()`, `LocalizedText`, `Attribute`'s inline triple-string shape, and the `attribute()` helper once all consumers are migrated. `Language`, `languages`, and `isLanguage` stay exported from `site-data.ts` (navigation and the switcher already depend on them).
- `catalogData` keys follow the slug: e.g. `catalogData.verticals.construction.label`, `catalogData.products["carrara-white-60x60"].title` or an equivalent stable key scheme — exact key naming is an implementation detail, but keys must be derivable from each item's slug so adding a product only requires adding its entry to both the structural array and `en.json`.
- Repeated attribute values (e.g. "60 × 60 cm", "On request", "Marble effect", "Used / export-ready") may share common keys under `catalogData.attributes` or `common` to avoid duplication, but every rendered string must resolve through the message catalog.
- `contact.ts` message builders (`buildWhatsAppMessage`, `buildEmailSubject`, `buildEmailBody`) resolve their templates from the message catalog using i18next interpolation (`{{productTitle}}`, `{{reference}}`) instead of inline ternaries. Product titles inside those messages come from the same catalog lookup, so contact copy and on-page copy can never diverge.
- `ContactButtons`, `ProductCard`, `SiteShell` (including `MobileNavigation`), `CatalogPageFeature`, `ProductPageFeature`, and `HomePageFeature` replace all `localize(...)` calls and inline `language ===` ternaries with `t(...)` lookups using the `language` prop. Hardcoded English strings in `SiteShell` (nav labels, "Skip to content", "Navigation", "Quick links", "Company", "Privacy Policy", "Legal notice", copyright line, footer contact placeholders) move into `en.json`.
- `App.tsx` continues to force `language = "en"` and routes remain language-free per the English-only URLs decision; the language switcher UI is unchanged and remains wired to `onLanguageChange` for future use.
- `index.html` keeps `lang="en"`. No hreflang, sitemap, or SEO changes in this step.
- Product titles that are proper nouns (e.g. "Toyota Land Cruiser 2021") may stay identical across locales but still live in `en.json` so the file remains the complete copy inventory.

## Testing Decisions

- A good test asserts externally visible behavior: rendered English text, generated contact URLs/messages, and route paths — never internal key names or i18n internals.
- The highest seam is the i18n lookup module plus component render output, because that is where language resolution meets the DOM. Existing tests already exercise this seam via `renderToStaticMarkup` with a `language` prop.
- `src/i18n` gets a dedicated test verifying: the English bundle loads, `getT("en")` resolves representative keys from every namespace, a non-English language falls back to English, and interpolation produces the expected contact strings.
- A completeness test should assert that every message key referenced in `en.json`'s expected structure is present (or that the codebase contains no unresolved `catalogData` references) — implementation may choose a key-coverage check over `site-data` + `en.json` rather than scanning source files.
- `contact.test.ts` is extended (or mirrored) to cover message generation through the new catalog: general inquiry and product inquiry, in English, with correct interpolation.
- Existing tests (`homepage-feature.test.tsx`, `site-shell.test.tsx`, `navigation.test.ts`, `site-data.test.ts`, `contact.test.ts`) are the prior art and should keep passing with minimal changes — primarily where they imported `localize`/`text`/`LocalizedText` helpers that are being removed.
- No new test seam is introduced; the `language` prop on page/feature components remains the single language entry point.

## Out of Scope

- Creating or reviewing `fr.json` and `tr.json` translations (the user will edit `en.json` first, then translations are added in a follow-up).
- Activating language switching: locale-prefixed routes, browser-language detection, persisted language preference, and `detectPreferredLanguage`/`switchLanguagePath` behavior all stay as they are (English-only).
- Any visual or UX change to the language switcher.
- SEO work: `hreflang`, localized slugs/URLs, sitemap, meta descriptions per locale.
- RTL support (not needed for en/fr/tr).
- Moving images, icons, or non-text assets.
- Changing catalog structure, adding/removing products, or editing the English copy itself beyond relocating it verbatim into `en.json`.

## Further Notes

- The existing `LocalizedText` model already contains draft French and Turkish strings for much of the catalog data. When `fr.json`/`tr.json` are created later, those drafts are the natural starting point, but they are currently unreachable (App forces `en`) and partially inconsistent — they should be treated as reference material, not authoritative translations.
- Glossary terms to respect in key naming and future translations: **Vertical**, **Category**, **Collection**, **Product**, **Inquiry**, **Export Process**, **Service Pillar**, **Destination Country**, **Logistics Preference** (see `GLOSSARY.md`).
- The site deliberately shows no public pricing; copy around "On request" status and the no-public-price notes must be preserved verbatim in `en.json`.
