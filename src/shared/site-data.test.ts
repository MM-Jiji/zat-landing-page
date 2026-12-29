import { describe, expect, it } from "vitest"

import {
  getCategoriesForVertical,
  getCollectionsForCategory,
  getFeaturedProducts,
  getProduct,
  getRelatedProducts,
  getVertical,
  products,
  verticals,
} from "./site-data"

describe("site data", () => {
  it("exposes the three commercial verticals", () => {
    expect(verticals).toHaveLength(3)
    expect(verticals.map((vertical) => vertical.slug)).toEqual([
      "construction",
      "vehicles",
      "cosmetics",
    ])
  })

  it("does not expose public pricing in the catalog model", () => {
    expect(products.every((product) => !("publicPrice" in product))).toBe(true)
  })

  it("offers featured products for the catalog homepage", () => {
    expect(getFeaturedProducts().length).toBeGreaterThan(0)
  })

  it("exposes a browsable cosmetics vertical", () => {
    const vertical = getVertical("cosmetics")
    expect(vertical?.image).toBe("/assets/cos.webp")

    const categories = getCategoriesForVertical("cosmetics")
    expect(categories.length).toBeGreaterThan(0)

    const featured = getFeaturedProducts("cosmetics")
    expect(featured.length).toBeGreaterThan(0)

    for (const product of featured) {
      expect(product.verticalSlug).toBe("cosmetics")
      expect(getCollectionsForCategory(product.categorySlug).length).toBeGreaterThan(0)
    }
  })

  it("keeps related products inside the cosmetics vertical", () => {
    const product = getProduct("vitamin-c-serum-30ml")
    expect(product).toBeDefined()

    const related = getRelatedProducts("vitamin-c-serum-30ml")
    expect(related.length).toBeGreaterThan(0)
    expect(related.every((candidate) => candidate.verticalSlug === "cosmetics")).toBe(true)
  })
})
