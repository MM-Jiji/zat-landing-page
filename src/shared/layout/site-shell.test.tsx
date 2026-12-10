import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"

import { SiteShell } from "./site-shell"

describe("SiteShell", () => {
  it("renders the monogram and an English-only public shell with a select-style language control", () => {
    const html = renderToStaticMarkup(
      <SiteShell
        language="en"
        onLanguageChange={() => {}}
        homeHref="/"
        catalogHref="/catalog"
        contactHref="/#contact"
      >
        <div>Public content</div>
      </SiteShell>
    )

    expect(html).toContain("<select")
    expect(html).toContain('option value="en"')
    expect(html).toContain(">EN<")
    expect(html).toContain('src="/assets/monogram-zat.svg"')
    expect(html).not.toContain('src="/assets/logo-zat.svg"')
    expect(html.match(/src="\/assets\/monogram-zat\.svg"/g)).toHaveLength(2)
    expect(html).toContain("h-8 w-6")
    expect(html).toContain("h-10 w-8")
    expect(html).toContain(">Home<")
    expect(html).toContain(">Catalog<")
    expect(html).toContain(">Contact<")
    expect(html).not.toContain("Accueil")
    expect(html).not.toContain("Catalogue")
    expect(html).not.toContain("Ana sayfa")
    expect(html).not.toContain("Katalog")
    expect(html).not.toContain("İletişim")
  })
})
