import { renderToStaticMarkup } from "react-dom/server"
import { MemoryRouter } from "react-router"
import { describe, expect, it } from "vitest"

import { type VerticalSlug } from "@/shared/site-data"
import { pathForState } from "@/shared/navigation"
import { CatalogPageFeature } from "./catalog-feature"

function renderCatalog(verticalSlug?: VerticalSlug) {
  return renderToStaticMarkup(
    <MemoryRouter>
      <CatalogPageFeature verticalSlug={verticalSlug} />
    </MemoryRouter>
  )
}

describe("CatalogPageFeature", () => {
  it("lists every vertical on the catalog landing grid", () => {
    const html = renderCatalog()

    expect(html).toContain("Building &amp; Interior Materials")
    expect(html).toContain("Vehicles")
    expect(html).toContain("Cosmetics")
    expect(html).toContain("/assets/cos.webp")
    expect(html).toContain(
      pathForState({ kind: "catalog", verticalSlug: "cosmetics" })
    )
  })

  it("renders the cosmetics vertical intro, categories, and featured products", () => {
    const html = renderCatalog("cosmetics")

    expect(html).toContain("Cosmetics")
    expect(html).toContain("A cosmetics vertical covering skincare essentials")
    expect(html).toContain("Skincare")
    expect(html).toContain("No public price")
    expect(html).toContain("Vitamin C Serum 30 ml")
    expect(html).toContain("/assets/cos.webp")
    expect(html).toContain(
      pathForState({
        kind: "product",
        verticalSlug: "cosmetics",
        categorySlug: "skincare",
        collectionSlug: "face-care",
        productSlug: "vitamin-c-serum-30ml",
      })
    )
  })
})
