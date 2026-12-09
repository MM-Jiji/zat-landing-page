import { describe, expect, it } from "vitest"

import { getFeaturedProducts, products, verticals } from "./site-data"

describe("site data", () => {
  it("exposes the two commercial verticals", () => {
    expect(verticals).toHaveLength(2)
    expect(verticals.map((vertical) => vertical.slug)).toEqual(["construction", "vehicles"])
  })

  it("does not expose public pricing in the catalog model", () => {
    expect(products.every((product) => !("publicPrice" in product))).toBe(true)
  })

  it("offers featured products for the catalog homepage", () => {
    expect(getFeaturedProducts().length).toBeGreaterThan(0)
  })
})
