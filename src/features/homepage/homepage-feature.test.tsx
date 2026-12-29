import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"

import { type Language } from "@/shared/site-data"
import { pathForState } from "@/shared/navigation"
import { HomePageFeature } from "./homepage-feature"

function renderHomepage(language: Language = "en") {
  return renderToStaticMarkup(<HomePageFeature language={language} />)
}

describe("HomePageFeature", () => {
  it("opens with the Home hero before the about block", () => {
    const html = renderHomepage()

    expect(html).toContain("Modern sourcing, built for serious buyers.")
    expect(html).toContain("A bridge between markets")
    expect(html.indexOf("Modern sourcing, built for serious buyers.")).toBeGreaterThanOrEqual(0)
    expect(html.indexOf("Modern sourcing, built for serious buyers.")).toBeLessThan(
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

  it("previews all three verticals in the catalog section with see-more links to their canonical catalog routes", () => {
    const html = renderHomepage()

    expect(html).toContain('id="catalog"')
    expect(html).toContain("Building &amp; Interior Materials")
    expect(html).toContain("Vehicles")
    expect(html).toContain("Cosmetics")
    expect(html).toContain("/assets/img3.webp")
    expect(html).toContain("/assets/img4.webp")
    expect(html).toContain("/assets/cos.webp")
    expect(html).toMatch(/grid gap-5 lg:grid-cols-3/)
    expect(html).toContain(
      pathForState({ kind: "catalog", verticalSlug: "construction" })
    )
    expect(html).toContain(
      pathForState({ kind: "catalog", verticalSlug: "vehicles" })
    )
    expect(html).toContain(
      pathForState({ kind: "catalog", verticalSlug: "cosmetics" })
    )
    expect(html).toContain("See more")
    expect(html).toContain(
      "Tiles, doors, bathroom fixtures, mirrors, aluminium systems, and architectural finishes."
    )
    expect(html).toContain(
      "Passenger cars, SUVs, vans, pickups, and commercial vehicles sourced from the Turkish market."
    )
    expect(html).toContain("03")
  })

  it("uses the hero headline as the page's single h1 and the about headline as h2", () => {
    const html = renderHomepage()

    expect(html.match(/<h1[\s>]/g)).toHaveLength(1)
    expect(html).toMatch(/<h1[^>]*>Modern sourcing, built for serious buyers./)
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
