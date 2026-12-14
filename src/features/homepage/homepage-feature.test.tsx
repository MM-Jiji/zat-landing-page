import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"

import { pathForState } from "@/shared/navigation"
import { type Language } from "@/shared/site-data"
import { HomePageFeature } from "./homepage-feature"

const catalogPreviewCards = [
  {
    label: "Building & Interior Materials",
    summary:
      "Tiles, doors, bathroom fixtures, mirrors, aluminium systems, and architectural finishes.",
    image: "/assets/img3.webp",
    verticalSlug: "construction" as const,
  },
  {
    label: "Vehicles",
    summary:
      "Passenger cars, SUVs, vans, pickups, and commercial vehicles sourced from the Turkish market.",
    image: "/assets/img4.webp",
    verticalSlug: "vehicles" as const,
  },
]

function renderHomepage(language: Language = "en") {
  return renderToStaticMarkup(<HomePageFeature language={language} />)
}

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;")
}

describe("HomePageFeature", () => {
  it("opens with the Home hero before the about block", () => {
    const html = renderHomepage()

    expect(html).toContain("Modern sourcing from Turkey")
    expect(html).toContain("A bridge between markets")
    expect(html.indexOf("Modern sourcing from Turkey")).toBeGreaterThanOrEqual(0)
    expect(html.indexOf("Modern sourcing from Turkey")).toBeLessThan(
      html.indexOf("A bridge between markets")
    )
  })

  it("exposes stable anchors for the in-page navigation destinations", () => {
    const html = renderHomepage()

    expect(html).toContain('id="home"')
    expect(html).toContain('id="about"')
    expect(html).toContain('id="catalog"')
    expect(html).toContain('id="services"')
    expect(html).toContain('id="process"')
    expect(html).toContain('id="contact"')
  })

  it("renders the sections in navbar order: home, about, catalog, services, process, contact", () => {
    const html = renderHomepage()

    const positions = [
      html.indexOf('id="home"'),
      html.indexOf('id="about"'),
      html.indexOf('id="catalog"'),
      html.indexOf('id="services"'),
      html.indexOf('id="process"'),
      html.indexOf('id="contact"'),
    ]

    expect(positions.every((position) => position >= 0)).toBe(true)
    const sorted = [...positions].sort((a, b) => a - b)
    expect(positions).toEqual(sorted)
  })

  it("previews both verticals in the catalog section with local hardcoded copy and see-more links to their canonical catalog routes", () => {
    const html = renderHomepage()

    expect(html).toContain('id="catalog"')
    for (const card of catalogPreviewCards) {
      expect(html).toContain(escapeHtml(card.label))
      expect(html).toContain(escapeHtml(card.summary))
      expect(html).toContain(`src="${card.image}"`)
      expect(html).toContain(`alt="${escapeHtml(card.label)}"`)
      expect(html).toContain(
        `href="${pathForState({ kind: "catalog", language: "en", verticalSlug: card.verticalSlug })}"`
      )
    }
  })

  it("uses the hero headline as the page's single h1 and the about headline as h2", () => {
    const html = renderHomepage()

    expect(html.match(/<h1[\s>]/g)).toHaveLength(1)
    expect(html).toMatch(/<h1[^>]*>Modern sourcing from Turkey/)
    expect(html).toMatch(/<h2[^>]*>A bridge between markets/)
  })

  it("gives the Home zone the committed forest-and-gold treatment", () => {
    const html = renderHomepage()

    expect(html).toMatch(/<section id="home"[^>]*class="[^"]*border-b-\[3px\][^"]*"/)
    expect(html).toMatch(/<section id="home"[^>]*class="[^"]*text-\[#f4f4f2\][^"]*"/)
    expect(html).toMatch(/<div class="relative isolate overflow-hidden bg-brand-forest"/)
    expect(html).not.toMatch(/<section id="about"[^>]*class="[^"]*bg-brand-forest/)
  })
})
