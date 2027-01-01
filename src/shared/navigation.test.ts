import { describe, expect, it } from "vitest"

import { pathForState } from "./navigation"

describe("navigation", () => {
  it("builds the home path", () => {
    expect(pathForState({ kind: "home" })).toBe("/")
  })

  it("builds catalog paths at each taxonomy depth", () => {
    expect(pathForState({ kind: "catalog" })).toBe("/catalog")
    expect(
      pathForState({ kind: "catalog", verticalSlug: "cosmetics" })
    ).toBe("/catalog/cosmetics")
    expect(
      pathForState({
        kind: "catalog",
        verticalSlug: "cosmetics",
        categorySlug: "skincare",
      })
    ).toBe("/catalog/cosmetics/skincare")
    expect(
      pathForState({
        kind: "catalog",
        verticalSlug: "cosmetics",
        categorySlug: "skincare",
        collectionSlug: "face-care",
      })
    ).toBe("/catalog/cosmetics/skincare/face-care")
  })

  it("builds catalog and product paths without locale prefixes", () => {
    expect(
      pathForState({
        kind: "product",
        verticalSlug: "vehicles",
        categorySlug: "suv-crossovers",
        collectionSlug: "premium-suv",
        productSlug: "toyota-land-cruiser-2021",
      })
    ).toBe("/catalog/vehicles/suv-crossovers/premium-suv/toyota-land-cruiser-2021")
  })
})
