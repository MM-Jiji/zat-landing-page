import { describe, expect, it } from "vitest"

import { pathForState, parseRoute } from "./navigation"

describe("navigation", () => {
  it("parses legacy locale-prefixed routes as English", () => {
    expect(parseRoute("/fr")).toEqual({ kind: "home" })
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

  it("round-trips the cosmetics vertical route", () => {
    expect(parseRoute("/catalog/cosmetics")).toEqual({
      kind: "catalog",
      verticalSlug: "cosmetics",
    })
    expect(
      pathForState({ kind: "catalog", verticalSlug: "cosmetics" })
    ).toBe("/catalog/cosmetics")
  })
})
