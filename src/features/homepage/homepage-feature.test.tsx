import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"

import { type Language } from "@/shared/site-data"
import { HomePageFeature } from "./homepage-feature"

function renderHomepage(language: Language = "en") {
  return renderToStaticMarkup(<HomePageFeature language={language} />)
}

describe("HomePageFeature", () => {
  it("opens with the bridge-between-markets detail block before the hero content", () => {
    const html = renderHomepage()

    expect(html).toContain("A bridge between markets")
    expect(html).toContain(
      "ZAT.SOURCING supports businesses seeking products and reliable supplier connections in Turkey and across international markets."
    )
    expect(html.indexOf("A bridge between markets")).toBeGreaterThanOrEqual(0)
    expect(html.indexOf("A bridge between markets")).toBeLessThan(
      html.indexOf("Modern sourcing from Turkey")
    )
  })

  it("exposes stable anchors for the in-page navigation destinations", () => {
    const html = renderHomepage()

    expect(html).toContain('id="about"')
    expect(html).toContain('id="services"')
    expect(html).toContain('id="process"')
    expect(html).toContain('id="contact"')
  })

  it("renders the sections in navbar order: intro, services, process, catalog, contact", () => {
    const html = renderHomepage()

    const positions = [
      html.indexOf("A bridge between markets"),
      html.indexOf("Six service pillars"),
      html.indexOf("Export process in five steps"),
      html.indexOf("Catalog by vertical"),
      html.indexOf("Talk to ZAT.SOURCING"),
    ]

    expect(positions.every((position) => position >= 0)).toBe(true)
    const sorted = [...positions].sort((a, b) => a - b)
    expect(positions).toEqual(sorted)
  })
})
