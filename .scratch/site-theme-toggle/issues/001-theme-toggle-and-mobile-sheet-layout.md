---
title: Theme toggle and mobile navigation sheet layout
labels:
  - ready-for-agent
---

# Theme toggle and mobile navigation sheet layout

**Status:** in-progress

## Problem Statement

Visitors of the ZAT.SOURCING public site cannot choose between a light and a dark presentation, even though the site already ships a full dark token palette. Users on phones and tablets also see a navigation sheet whose copy is filler text, whose language switcher sits in the header row instead of with the other actions, and whose buttons are left-aligned, which reads poorly in a centered sheet.

## Solution

Add a theme toggle icon button next to the language switcher that flips the site between light and dark. The site follows the operating system's color scheme by default; the first click on the toggle pins an explicit light or dark theme (persisted across visits). In the mobile/tablet navigation sheet: remove the helper sentence, move the language switcher below the Contact button alongside the new theme toggle, and center the text of all buttons.

## User Stories

1. As a visitor, I want the site to match my operating system's light/dark preference by default, so that the site feels native to my device.
2. As a visitor, I want a visible theme toggle in the header, so that I can override the system preference when I prefer the other theme.
3. As a visitor, I want the toggle to show the action it will perform (e.g. a moon icon in light mode, a sun icon in dark mode), so that its behavior is predictable.
4. As a visitor, I want my theme choice to persist across page loads and navigation, so that I don't have to re-select it on every visit.
5. As a visitor, I want my theme choice to apply to every page of the site (home, catalog, product pages), so that the experience is consistent.
6. As a visitor, I want the theme toggle to be keyboard accessible with a descriptive accessible name, so that screen reader and keyboard users can operate it.
7. As a visitor on a desktop viewport, I want the theme toggle placed immediately after the language switcher in the header, so that site preferences are grouped together.
8. As a visitor on a phone or tablet, I want the theme toggle inside the navigation sheet after the Contact button, so that it is reachable without crowding the collapsed header.
9. As a mobile visitor, I want the language switcher moved out of the sheet header and placed after the Contact button, so that all action controls sit together at the bottom of the menu.
10. As a mobile visitor, I want the "Jump to a section or switch language." sentence removed, so that the sheet only shows meaningful content.
11. As a mobile visitor, I want all navigation sheet buttons to have centered text, so that the menu looks balanced.
12. As a visitor, I want toggling the theme not to cause a flash of the wrong theme on load, so that the page renders correctly immediately.
13. As a visitor, I want the theme toggle to work alongside the existing "d" keyboard shortcut in the theme provider, so that both input methods stay consistent.

## Implementation Decisions

- Reuse the existing `ThemeProvider` / `useTheme` infrastructure; no new theme state management. The provider already defaults to `system`, persists the chosen theme in `localStorage`, and reacts to `prefers-color-scheme` changes while the theme is `system`.
- Add a new `ThemeToggle` component in the shared layout area (alongside `LanguageSwitcher`), rendered as an icon-only `Button` (`variant="outline"`, `size="icon"`) matching the visual language of the existing switcher (rounded-full, `border-brand-gold/55`, `bg-background`, `text-foreground`). It uses `Sun`/`Moon` icons from `lucide-react` (already a dependency).
- Toggle behavior: explicit two-state flip. When the current theme is `dark` (explicit or resolved from system), clicking sets `light`; otherwise clicking sets `dark`. After the first interaction the theme is pinned and no longer follows the OS. The provider's resolved theme determines which icon is shown.
- The toggle gets a localized `aria-label` (new i18n keys, e.g. `common.theme.toggleToDark` / `common.theme.toggleToLight` or a single `theme` label plus dynamic state) added to the English locale file; other locale files do not exist yet, so only `en.json` is updated.
- Desktop header: render `ThemeToggle` immediately after `LanguageSwitcher` in the existing `hidden xl:flex` controls container.
- Mobile sheet (`MobileNavigation`):
  - Delete the `nav.sheetBody` paragraph and its i18n usage (the `sheetBody` key may be removed from `en.json` since nothing else references it — verify before deleting).
  - Remove `LanguageSwitcher` from the sheet header row next to the close button; keep only the close button there.
  - In the navigation grid, after the Contact button, add a row/area containing `LanguageSwitcher` followed by `ThemeToggle`, and center the text of every button in the sheet (change `justify-start`/`text-left` to centered alignment; consider `sm:grid-cols-2` layout implications so the Contact button and the controls row still look balanced).
- `SiteShell` already renders inside `ThemeProvider` (wired in `main.tsx`), so `useTheme` can be consumed directly by the new component without prop drilling. Tests will need to wrap `SiteShell` in `ThemeProvider`.
- No changes to catalog, product, or homepage feature code are expected; the dark palette already exists in `index.css`. If visual audit during implementation reveals hard-coded light-only colors that break dark mode on those pages, fix them minimally within this work and note it in the issue.

## Testing Decisions

- Good tests assert external behavior only: presence of the toggle button and its accessible name, its position relative to the language switcher, sheet content changes, and the `dark` class applied to the document root — not internal state or class-ordering trivia.
- Extend the existing `SiteShell` render tests (`renderToStaticMarkup` from `react-dom/server`, Vitest) — this is the established seam for shell-level assertions.
- Wrap `SiteShell` in `ThemeProvider` in tests that exercise theme behavior; assert that the toggle button renders with the correct icon/label per theme and that choosing a theme toggles the root `dark` class (or assert provider-level behavior separately if DOM class assertions prove impractical in static markup).
- Prior art: `site-shell.test.tsx` for shell structure, `i18n/index.test.ts` for locale key coverage if locale parity tests exist.
- Verify manually in the browser: system-follow on first load, toggle persistence across reload, mobile sheet layout at small breakpoints.

## Out of Scope

- A three-state (system/light/dark) selector UI or a settings page for theme.
- Theme-aware redesign of individual sections beyond fixing colors that are broken in dark mode.
- Persisting theme per-language or per-route.
- Adding locale files for French/Turkish (the i18n system only loads `en` today).
- Changes to the language switcher itself or to routing/URL structure.

## Further Notes

- The `ThemeProvider` already includes a "d" keyboard shortcut and cross-tab `storage` sync; the new toggle should not interfere with either.
- `contact-buttons.tsx` and footer use fixed dark surfaces (`bg-brand-forest`, `text-brand-offwhite`) which are intentionally theme-independent; leave them as-is unless they look broken.
