import { useEffect } from "react"

import { SiteShell } from "@/shared/layout/site-shell"
import { ensureLanguagePath, parseRoute, pathForState, switchLanguagePath } from "@/shared/navigation"
import { type Language } from "@/shared/site-data"
import { CatalogPage } from "@/pages/catalog-page"
import { HomePage } from "@/pages/home-page"
import { ProductPage } from "@/pages/product-page"

export function App() {
  const pathname = window.location.pathname
  const parsedRoute = parseRoute(pathname)
  const language: Language = "en"

  useEffect(() => {
    if (!parsedRoute) {
      window.history.replaceState({}, "", ensureLanguagePath(pathname, language))
      return
    }

    if (parsedRoute.language !== language) {
      window.history.replaceState({}, "", switchLanguagePath(pathname, language))
    }
  }, [language, parsedRoute, pathname])

  const handleLanguageChange = (nextLanguage: Language) => {
    window.location.assign(switchLanguagePath(window.location.pathname, nextLanguage))
  }

  const homeHref = "/"
  const catalogHref = pathForState({ kind: "catalog", language })
  const contactHref = "/#contact"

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
      catalogHref={catalogHref}
      contactHref={contactHref}
    >
      {page}
    </SiteShell>
  )
}

export default App
