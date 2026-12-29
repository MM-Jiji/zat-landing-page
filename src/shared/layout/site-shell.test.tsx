import type { ReactNode } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"

import { ThemeProvider } from "@/components/theme-provider"

import { SiteShell } from "./site-shell"

function renderShell(
  children: ReactNode = <div>Public content</div>,
  shellProps: { chrome?: "full" | "back"; showFooter?: boolean } = {}
) {
  return renderToStaticMarkup(
    <ThemeProvider>
      <SiteShell
        language="en"
        onLanguageChange={() => {}}
        homeHref="/"
        contactHref="/#contact"
        chrome={shellProps.chrome}
        showFooter={shellProps.showFooter}
      >
        {children}
      </SiteShell>
    </ThemeProvider>
  )
}

describe("SiteShell", () => {
  it("renders the monogram, the skip link, and a public shell with a select-style language control", () => {
    const html = renderShell()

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

  it("renders the theme toggle immediately after the language switcher in the desktop controls", () => {
    const html = renderShell()

    const languageLabel = html.indexOf('aria-label="Language"')
    const themeLabel = html.indexOf('aria-label="Switch to dark theme"')

    expect(languageLabel).toBeGreaterThanOrEqual(0)
    expect(themeLabel).toBeGreaterThan(languageLabel)
  })

  it("labels the theme toggle for the resolved theme", () => {
    const lightHtml = renderToStaticMarkup(
      <ThemeProvider defaultTheme="light">
        <SiteShell
          language="en"
          onLanguageChange={() => {}}
          homeHref="/"
          contactHref="/#contact"
        >
          <div />
        </SiteShell>
      </ThemeProvider>
    )
    const darkHtml = renderToStaticMarkup(
      <ThemeProvider defaultTheme="dark">
        <SiteShell
          language="en"
          onLanguageChange={() => {}}
          homeHref="/"
          contactHref="/#contact"
        >
          <div />
        </SiteShell>
      </ThemeProvider>
    )

    expect(lightHtml).toContain('aria-label="Switch to dark theme"')
    expect(darkHtml).toContain('aria-label="Switch to light theme"')
    expect(darkHtml).not.toContain('aria-label="Switch to dark theme"')
  })

  it("links the navbar items to the homepage section anchors", () => {
    const html = renderShell()

    expect(html).toMatch(/href="\/#about"[^>]*>About</)
    expect(html).toMatch(/href="\/#catalog"[^>]*>Catalog</)
    expect(html).toMatch(/href="\/#services"[^>]*>Services</)
    expect(html).toMatch(/href="\/#process"[^>]*>Our Process</)
    expect(html).toMatch(/href="\/#contact"[^>]*>Contact</)
  })

  it("renders the footer contact details with placeholder values", () => {
    const html = renderShell()

    expect(html).toContain(
      "Istanbul, Türkiye"
    )
    expect(html).toContain("zatsourcing@gmail.com")
    expect(html).toContain("+90 543 143 88 76")
  })

  it("renders footer social links for Instagram and TikTok", () => {
    const html = renderShell()

    expect(html).toContain("https://www.instagram.com/zat.sourcing.turquie")
    expect(html).toContain('aria-label="Instagram"')
    expect(html).toContain("https://www.tiktok.com/@zat.sourcing")
    expect(html).toContain('aria-label="TikTok"')
  })

  it("renders a quick links column mirroring the navbar destinations", () => {
    const html = renderShell()

    expect(html).toContain("Quick links")
    const footerStart = html.indexOf("<footer")
    const footer = html.slice(footerStart)

    expect(footer).toMatch(/href="\/"[^>]*>Home</)
    expect(footer).toMatch(/href="\/#about"[^>]*>About</)
    expect(footer).toMatch(/href="\/#catalog"[^>]*>Catalog</)
    expect(footer).toMatch(/href="\/#services"[^>]*>Services</)
    expect(footer).toMatch(/href="\/#process"[^>]*>Our Process</)
    expect(footer).toMatch(/href="\/#contact"[^>]*>Contact</)
  })

  it("renders a company column with privacy policy and legal notice links", () => {
    const html = renderShell()

    expect(html).toContain("Company")
    expect(html).toContain(">Privacy Policy<")
    expect(html).toContain(">Legal notice<")
    expect(html).toContain("ZAT.SOURCING. All rights reserved.")
  })

  it("renders only a Back button in the header for back chrome and keeps the footer by default", () => {
    const html = renderShell(<div>Catalog content</div>, { chrome: "back" })
    const header = html.slice(
      html.indexOf("<header"),
      html.indexOf("</header>")
    )

    expect(html).toContain("Skip to content")
    expect(header).toContain(">Back<")
    expect(header).toContain('href="/"')
    expect(header).not.toContain('src="/assets/monogram-zat.svg"')
    expect(header).not.toContain('aria-label="Primary"')
    expect(header).not.toContain("Open navigation menu")
    expect(header).not.toContain("<select")
    expect(html).toContain('<main id="content">')
    expect(html).toContain("<footer")
  })

  it("omits the footer when showFooter is false", () => {
    const html = renderShell(<div>Product content</div>, {
      chrome: "back",
      showFooter: false,
    })

    expect(html).toContain(">Back<")
    expect(html).toContain('<main id="content">')
    expect(html).not.toContain("<footer")
    expect(html).not.toContain("All rights reserved")
  })
})
