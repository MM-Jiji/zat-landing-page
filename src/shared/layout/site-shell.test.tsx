import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"

import { SiteShell } from "./site-shell"

describe("SiteShell", () => {
  it("renders the monogram, the skip link, and a public shell with a select-style language control", () => {
    const html = renderToStaticMarkup(
      <SiteShell
        language="en"
        onLanguageChange={() => {}}
        homeHref="/"
        contactHref="/#contact"
      >
        <div>Public content</div>
      </SiteShell>
    )

    expect(html).toContain("Skip to content")
    expect(html).toContain("<select")
    expect(html).toContain("Open navigation menu")
    expect(html).toContain('option value="en"')
    expect(html).toContain('option value="fr"')
    expect(html).toContain('option value="tr"')
    expect(html).toContain(">EN<")
    expect(html).toContain(">FR<")
    expect(html).toContain(">TR<")
    expect(html).toContain('src="/assets/monogram-zat.svg"')
    expect(html).not.toContain('src="/assets/logo-zat.svg"')
    expect(html.match(/src="\/assets\/monogram-zat\.svg"/g)).toHaveLength(2)
    expect(html).toContain("h-10 w-8")
    expect(html).toContain("h-11 w-9")
    expect(html).toContain(">Home<")
    expect(html).toContain(">Catalog<")
    expect(html).toContain(">Contact<")
    expect(html).not.toContain("Accueil")
    expect(html).not.toContain("Catalogue")
    expect(html).not.toContain("Ana sayfa")
    expect(html).not.toContain("Katalog")
    expect(html).not.toContain("İletişim")
  })

  it("links the navbar items to the homepage section anchors", () => {
    const html = renderToStaticMarkup(
      <SiteShell
        language="en"
        onLanguageChange={() => {}}
        homeHref="/"
        contactHref="/#contact"
      >
        <div>Public content</div>
      </SiteShell>
    )

    expect(html).toMatch(/href="\/#about"[^>]*>About</)
    expect(html).toMatch(/href="\/#catalog"[^>]*>Catalog</)
    expect(html).toMatch(/href="\/#services"[^>]*>Services</)
    expect(html).toMatch(/href="\/#process"[^>]*>Our Process</)
    expect(html).toMatch(/href="\/#contact"[^>]*>Contact</)
  })
})
