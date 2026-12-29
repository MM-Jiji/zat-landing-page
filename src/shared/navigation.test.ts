import { describe, expect, it } from "vitest"

import {
  detectPreferredLanguage,
  ensureLanguagePath,
  pathForState,
  parseRoute,
  switchLanguagePath,
} from "./navigation"

describe("navigation", () => {
  it("parses legacy locale-prefixed routes as English", () => {
    expect(parseRoute("/fr")).toEqual({ kind: "home", language: "en" })
  })

  it("builds catalog and product paths without locale prefixes", () => {
    expect(
      pathForState({
        kind: "product",
        language: "en",
        verticalSlug: "vehicles",
        categorySlug: "suv-crossovers",
        collectionSlug: "premium-suv",
        productSlug: "toyota-land-cruiser-2021",
      })
    ).toBe("/catalog/vehicles/suv-crossovers/premium-suv/toyota-land-cruiser-2021")
  })

  it("round-trips the cosmetics vertical route", () => {
    expect(parseRoute("/catalog/cosmetics")).toEqual({
      kind: "catalog",
      language: "en",
      verticalSlug: "cosmetics",
    })
    expect(
      pathForState({ kind: "catalog", language: "en", verticalSlug: "cosmetics" })
    ).toBe("/catalog/cosmetics")
  })

  it("defaults to English regardless of browser preferences", () => {
    expect(detectPreferredLanguage("/", ["fr-FR", "en-US"], null)).toBe("en")
  })

  it("strips locale prefixes when switching language", () => {
    expect(switchLanguagePath("/fr/catalog/vehicles/suv-crossovers", "tr")).toBe(
      "/catalog/vehicles/suv-crossovers"
    )
  })

  it("leaves bare paths language-free", () => {
    expect(ensureLanguagePath("/catalog", "en")).toBe("/catalog")
  })
})
