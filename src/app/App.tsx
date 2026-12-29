import { useEffect } from "react"

import { SiteShell } from "@/shared/layout/site-shell"
import { parseRoute, pathForState } from "@/shared/navigation"
import { type Language } from "@/shared/site-data"
import { CatalogPage } from "@/pages/catalog-page"
import { HomePage } from "@/pages/home-page"
import { ProductPage } from "@/pages/product-page"

export function App() {
  const pathname = window.location.pathname
  const parsedRoute = parseRoute(pathname)
  const language: Language = "en"

  const canonicalPath = parsedRoute ? pathForState(parsedRoute) : pathname

  useEffect(() => {
    if (window.location.pathname !== canonicalPath) {
      window.history.replaceState({}, "", canonicalPath)
    }
  }, [canonicalPath])

  const handleLanguageChange = (_nextLanguage: Language) => {
    void _nextLanguage
    window.location.assign(window.location.pathname)
  }

  const homeHref = "/"
  const contactHref = "/#contact"

  const chrome = parsedRoute && parsedRoute.kind !== "home" ? "back" : "full"
  const showFooter = parsedRoute?.kind !== "product"

  const page = (() => {
    if (!parsedRoute || parsedRoute.kind === "home") {
      return <HomePage language={language} />
    }

    if (parsedRoute.kind === "catalog") {
      return (
        <CatalogPage
          language={language}
          verticalSlug={parsedRoute.verticalSlug}
          categorySlug={parsedRoute.categorySlug}
          collectionSlug={parsedRoute.collectionSlug}
        />
      )
    }

    return (
      <ProductPage
        language={language}
        verticalSlug={parsedRoute.verticalSlug}
        categorySlug={parsedRoute.categorySlug}
        collectionSlug={parsedRoute.collectionSlug}
        productSlug={parsedRoute.productSlug}
      />
    )
  })()

  return (
    <SiteShell
      language={language}
      onLanguageChange={handleLanguageChange}
      homeHref={homeHref}
      contactHref={contactHref}
      chrome={chrome}
      showFooter={showFooter}
    >
      {page}
    </SiteShell>
  )
}

export default App
