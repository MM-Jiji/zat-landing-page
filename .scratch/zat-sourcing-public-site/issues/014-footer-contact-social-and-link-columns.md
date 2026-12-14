---
title: Footer contact details, social icons, and link columns
labels:
  - ready-for-agent
---

# Footer contact details, social icons, and link columns

**Status:** ready-for-agent

## Problem Statement

The footer currently shows only the ZAT.SOURCING brand block (monogram, name, slogan) and the copyright line. The right-hand column is empty after the previous contact blocks were removed, so the footer no longer gives visitors any way to find the company's address, email, phone, or social presence, and it offers no navigation shortcuts. The owner wants a richer footer, but strictly limited to the elements they listed — no extra text, headings, or decorative elements beyond the request.

## Solution

Extend the footer with exactly the following, and nothing more:

1. Below the ZAT.SOURCING slogan in the brand block: a contact list with a Lucide `MapPin` icon followed by a placeholder company address, a Lucide `Mail` icon followed by a placeholder email address, and a Lucide `Phone` icon followed by a placeholder phone number. All three values are fictitious placeholders the owner will replace later.
2. Below the phone line: the Instagram and TikTok social icons side by side, each linking to a placeholder ZAT.SOURCING social page URL that the owner will replace later.
3. Two link columns: the first titled "Quick links" containing the same navigation links as the navbar (each pointing to its homepage section), and the second titled "Company" containing links to "Privacy Policy" and "Legal notice".

The footer keeps its current forest-green surface, gold accents, typography, and overall structure. Only the listed elements are added.

## User Stories

1. As a visitor, I want to see the company's address in the footer, so that I know where the business is located.
2. As a visitor, I want the address to be marked with a recognizable location-pin icon, so that I can scan the contact block quickly.
3. As a visitor, I want to see the company's email address in the footer, so that I can write to the team without visiting the contact section.
4. As a visitor, I want the email line marked with a mail icon, so that the contact block reads as a coherent list.
5. As a visitor, I want to see the company's phone number in the footer, so that I can call the team directly.
6. As a visitor, I want the phone line marked with a phone icon, so that each contact channel is visually distinct.
7. As a visitor, I want the contact details to appear directly under the brand slogan, so that they are associated with the company identity.
8. As a visitor, I want to find the company's Instagram page from the footer, so that I can follow the brand on social media.
9. As a visitor, I want to find the company's TikTok page from the footer, so that I can follow the brand on social media.
10. As a visitor, I want the two social icons side by side, so that they read as one compact social row.
11. As a visitor, I want the social icons placed right under the phone contact line, so that all contact and social channels form one block.
12. As a visitor, I want social links to open the company's social pages, so that I land on the right profile.
13. As a visitor, I want a "Quick links" column in the footer, so that I can navigate without scrolling back to the header.
14. As a visitor, I want the quick links to match the navbar entries, so that the footer navigation is predictable.
15. As a visitor, I want each quick link to lead to its matching homepage section, so that footer navigation behaves like the navbar.
16. As a visitor, I want the Contact destination included in the quick links, so that every section of the page is reachable from the footer.
17. As a visitor, I want a "Company" column in the footer, so that corporate information is grouped in one place.
18. As a visitor, I want a "Privacy Policy" link in the Company column, so that I can review how my data is handled.
19. As a visitor, I want a "Legal notice" link in the Company column, so that I can review the company's legal information.
20. As a visitor, I want the footer to keep its current dark green and gold identity, so that the page's visual system stays consistent.
21. As a visitor on mobile, I want the footer content to stack readably, so that contact details and links remain usable on small screens.
22. As a visitor on desktop, I want the footer columns laid out in a balanced grid, so that the footer doesn't feel empty on one side.
23. As the site owner, I want placeholder contact values that are easy to spot, so that I can replace them with the real address, email, and phone.
24. As the site owner, I want placeholder social URLs that are easy to spot, so that I can replace them with the real Instagram and TikTok pages.
25. As the site owner, I want no text or elements beyond what I listed, so that the footer stays exactly as scoped.
26. As a maintainer, I want the footer content defined in one place, so that future updates to contact details or links are simple.
27. As a maintainer, I want Lucide icons used for the contact lines, consistent with the existing icon dependency, so that the project does not accumulate parallel icon systems.
28. As a maintainer, I want social icons rendered consistently in size and stroke with the Lucide contact icons, so that the contact block looks like one family.
29. As a maintainer, I want the existing footer structure and copyright line preserved, so that this change extends rather than rebuilds the footer.
30. As a keyboard user, I want all footer links and social icons focusable with visible focus states, so that the footer remains accessible.

## Implementation Decisions

- The footer is part of the shared site shell; all additions happen inside the existing footer markup in the shared layout module — no new shared UI component is created for this.
- Contact icons come from `lucide-react`, which is already a project dependency: `MapPin` for the address, `Mail` for the email, `Phone` for the phone number.
- **TikTok icon decision:** `lucide-react` does not ship a TikTok brand icon (Lucide does not include TikTok in its brand icon set). The Instagram icon comes from `lucide-react`; the TikTok icon is implemented as a small inline SVG matching Lucide's stroke style, size, and weight so the pair reads as one family. This is the minimal deviation needed to honor the brief; no additional icon library is added.
- The contact values are obvious placeholders (a fictitious Istanbul-style address, a fictitious email, a fictitious phone number) that the owner will replace.
- The Instagram and TikTok links use clearly fictitious placeholder URLs (e.g. the brand name in a social URL) that the owner will replace. They open in a new tab with appropriate `rel` attributes.
- The "Quick links" column reuses the same destinations as the header navigation: Home, About, Catalog, Services, Our Process, and Contact, each pointing at its section anchor exactly like the navbar. The labels match the navbar labels.
- The "Company" column contains two links: "Privacy Policy" and "Legal notice". These pages do not exist yet; the links use placeholder destinations (`#`) for now. Creating those pages is out of scope.
- Column headings ("Quick links", "Company") are static English labels, consistent with the navbar labels which are already static English.
- The existing brand block, separator, and copyright line stay unchanged. The empty right-hand grid column is replaced by the two link columns; the contact icons and social row attach to the brand block under the slogan.
- No new text, marketing copy, or decorative elements are added beyond the listed items.

## Testing Decisions

- A good test exercises rendered behavior only: what a visitor sees and where links point — never implementation details such as which component renders an icon.
- The seam is the **rendered site shell output** — the same seam already used by the existing site shell tests. No new seam is introduced; the ideal of one seam holds.
- Tests assert:
  - The placeholder address, email, and phone text appear in the footer.
  - The footer exposes links whose accessible names or content identify the Instagram and TikTok destinations.
  - The "Quick links" column lists all six navbar entries (Home, About, Catalog, Services, Our Process, Contact) and each link's href matches the destination the navbar uses for that section.
  - The "Company" column contains "Privacy Policy" and "Legal notice" links.
  - The copyright line is still present and unchanged.
- Prior art: `src/shared/layout/site-shell.test.tsx` already tests the shell's rendered markup, navigation links, and menu behavior — new assertions extend that file.

## Out of Scope

- Creating the actual Privacy Policy or Legal notice pages.
- Real contact values or real social URLs — placeholders only; the owner replaces them.
- Redesigning the footer's colors, typography, spacing system, or brand block.
- Adding any text, headings, newsletters, or elements beyond the listed items.
- Changing the header navigation or the mobile sheet.
- Translating the new labels — the navbar labels are already static English and the footer follows suit.

## Further Notes

- The owner explicitly framed the placeholder values as temporary: "mets une adresse, mail et phone fictif je les remplacerais" and "lien fictifs je les remplacerais". Placeholders should be obvious enough to be impossible to miss in review.
- The TikTok constraint is real: Lucide's brand icon coverage does not include TikTok. If the owner prefers a pure-Lucide solution, the alternative would be a generic icon — rejected here because it would not read as TikTok.
