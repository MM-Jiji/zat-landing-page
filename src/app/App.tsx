import { useEffect } from "react"

import { SiteShell } from "@/shared/layout/site-shell"
import { detectPreferredLanguage, ensureLanguagePath, parseRoute, pathForState, switchLanguagePath } from "@/shared/navigation"
import { type Language } from "@/shared/site-data"
import { CatalogPage } from "@/pages/catalog-page"
import { HomePage } from "@/pages/home-page"
import { ProductPage } from "@/pages/product-page"

const languageStorageKey = "zat-sourcing-language"

export function App() {
  const pathname = window.location.pathname
  const parsedRoute = parseRoute(pathname)
  const storedLanguage = window.localStorage.getItem(languageStorageKey)
  const language = parsedRoute?.language ?? detectPreferredLanguage(pathname, window.navigator.languages, storedLanguage)

  useEffect(() => {
    window.localStorage.setItem(languageStorageKey, language)
  }, [language])

  useEffect(() => {
    if (!parsedRoute) {
      window.history.replaceState({}, "", ensureLanguagePath(pathname, language))
    }
  }, [language, parsedRoute, pathname])

  const handleLanguageChange = (nextLanguage: Language) => {
    window.localStorage.setItem(languageStorageKey, nextLanguage)
    window.location.assign(switchLanguagePath(window.location.pathname, nextLanguage))
  }

  const homeHref = `/${language}`
  const catalogHref = pathForState({ kind: "catalog", language })
  const contactHref = `${homeHref}#contact-${language}`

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
