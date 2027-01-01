import { useEffect } from "react"
import {
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useMatch,
  useNavigate,
  useParams,
} from "react-router"

import { SiteShell } from "@/shared/layout/site-shell"
import {
  isLanguage,
  type CategorySlug,
  type CollectionSlug,
  type ProductSlug,
  type VerticalSlug,
} from "@/shared/site-data"
import { CatalogPage } from "@/pages/catalog-page"
import { HomePage } from "@/pages/home-page"
import { ProductPage } from "@/pages/product-page"

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        try {
          target.scrollIntoView()
        } catch {
          // jsdom does not implement scrollIntoView; ignore in tests.
        }
        return
      }
    }
    if (typeof window.scrollTo === "function") {
      try {
        window.scrollTo(0, 0)
      } catch {
        // jsdom does not implement scrollTo; ignore in tests.
      }
    }
  }, [pathname, hash])

  return null
}

function CatalogRoute() {
  const { vertical, category, collection } = useParams()

  return (
    <CatalogPage
      verticalSlug={vertical as VerticalSlug | undefined}
      categorySlug={category as CategorySlug | undefined}
      collectionSlug={collection as CollectionSlug | undefined}
    />
  )
}

function ProductRoute() {
  const { vertical, category, collection, product } = useParams()

  return (
    <ProductPage
      verticalSlug={vertical as VerticalSlug}
      categorySlug={category as CategorySlug | undefined}
      collectionSlug={collection as CollectionSlug | undefined}
      productSlug={product as ProductSlug}
    />
  )
}

function LegacyLocaleRedirect() {
  const { lang, "*": rest } = useParams()
  const location = useLocation()

  if (!lang || !isLanguage(lang)) {
    return <Navigate to="/" replace />
  }

  const pathname = rest ? `/${rest}` : "/"
  return (
    <Navigate
      to={{ pathname, search: location.search, hash: location.hash }}
      replace
    />
  )
}

function RoutedShell() {
  const location = useLocation()
  const navigate = useNavigate()
  const catalogArea = useMatch({ path: "/catalog", end: false })
  const productRoute = useMatch(
    "/catalog/:vertical/:category/:collection/:product"
  )

  const chrome = catalogArea ? "back" : "full"
  const showFooter = !productRoute
  const canGoBack = location.key !== "default"

  return (
    <SiteShell
      homeHref="/"
      contactHref="/#contact"
      chrome={chrome}
      showFooter={showFooter}
      linkComponent={Link}
      canGoBack={canGoBack}
      onNavigateBack={() => navigate(-1)}
    >
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<CatalogRoute />} />
        <Route path="/catalog/:vertical" element={<CatalogRoute />} />
        <Route path="/catalog/:vertical/:category" element={<CatalogRoute />} />
        <Route
          path="/catalog/:vertical/:category/:collection"
          element={<CatalogRoute />}
        />
        <Route
          path="/catalog/:vertical/:category/:collection/:product"
          element={<ProductRoute />}
        />
        <Route path="/:lang" element={<LegacyLocaleRedirect />} />
        <Route path="/:lang/*" element={<LegacyLocaleRedirect />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </SiteShell>
  )
}

export function App() {
  return (
    <>
      <ScrollManager />
      <RoutedShell />
    </>
  )
}

export default App
