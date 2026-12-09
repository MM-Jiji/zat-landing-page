import { describe, expect, it } from "vitest"

import {
  detectPreferredLanguage,
  ensureLanguagePath,
  pathForState,
  parseRoute,
  switchLanguagePath,
} from "./navigation"

describe("navigation", () => {
  it("parses the home route in a supported language", () => {
    expect(parseRoute("/fr")).toEqual({ kind: "home", language: "fr" })
  })

  it("builds catalog and product paths", () => {
    expect(
      pathForState({
        kind: "product",
        language: "en",
        verticalSlug: "vehicles",
        categorySlug: "suv-crossovers",
        collectionSlug: "premium-suv",
        productSlug: "toyota-land-cruiser-2021",
      })
    ).toBe("/en/catalog/vehicles/suv-crossovers/premium-suv/toyota-land-cruiser-2021")
  })

  it("detects language from browser preferences when the URL is not localized", () => {
    expect(detectPreferredLanguage("/", ["fr-FR", "en-US"], null)).toBe("fr")
  })

  it("keeps a localized path when switching language", () => {
    expect(switchLanguagePath("/fr/catalog/vehicles/suv-crossovers", "tr")).toBe(
      "/tr/catalog/vehicles/suv-crossovers"
    )
  })

  it("adds a language prefix to bare paths", () => {
    expect(ensureLanguagePath("/catalog", "en")).toBe("/en/catalog")
  })
})
