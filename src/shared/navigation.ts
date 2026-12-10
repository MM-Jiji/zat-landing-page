import {
  isLanguage,
  languages,
  type Language,
  type ProductSlug,
  type VerticalSlug,
  type CategorySlug,
  type CollectionSlug,
} from "./site-data"

export type RouteKind = "home" | "catalog" | "product"

export type RouteState =
  | {
      kind: "home"
      language: Language
    }
  | {
      kind: "catalog"
      language: Language
      verticalSlug?: VerticalSlug
      categorySlug?: CategorySlug
      collectionSlug?: CollectionSlug
    }
  | {
      kind: "product"
      language: Language
      verticalSlug: VerticalSlug
      categorySlug: CategorySlug
      collectionSlug: CollectionSlug
      productSlug: ProductSlug
    }

const ROOTS = new Set(["", "/"])
const CATALOG_ROOT = "catalog"

export function normalizeLanguage(input: string | null | undefined): Language {
  if (input && isLanguage(input)) {
    return input
  }

  return "en"
}

export function detectPreferredLanguage(
  _pathname: string,
  _navigatorLanguages: readonly string[] = [],
  _storedLanguage?: string | null
): Language {
  void _navigatorLanguages
  void _storedLanguage
  return "en"
}

function stripLanguagePrefix(pathname: string) {
  const segments = pathname.split("/").filter(Boolean)
  if (segments.length > 0 && isLanguage(segments[0])) {
    const stripped = `/${segments.slice(1).join("/")}`
    return stripped === "/" ? "/" : stripped
  }

  return pathname.startsWith("/") ? pathname : `/${pathname}`
}

export function parseRoute(pathname: string): RouteState | null {
  const segments = pathname.split("/").filter(Boolean)
  if (segments.length === 0) {
    return null
  }

  const routeSegments = [...segments]
  if (routeSegments.length > 0 && isLanguage(routeSegments[0])) {
    routeSegments.shift()
  }

  const [section, verticalSlug, categorySlug, collectionSlug, productSlug] = routeSegments

  if (!section) {
    return { kind: "home", language: "en" }
  }

  if (section === CATALOG_ROOT) {
    if (!verticalSlug) {
      return { kind: "catalog", language: "en" }
    }

    if (!categorySlug) {
      return {
        kind: "catalog",
        language: "en",
        verticalSlug: verticalSlug as VerticalSlug,
      }
    }

    if (!collectionSlug) {
      return {
        kind: "catalog",
        language: "en",
        verticalSlug: verticalSlug as VerticalSlug,
        categorySlug: categorySlug as CategorySlug,
      }
    }

    if (!productSlug) {
      return {
        kind: "catalog",
        language: "en",
        verticalSlug: verticalSlug as VerticalSlug,
        categorySlug: categorySlug as CategorySlug,
        collectionSlug: collectionSlug as CollectionSlug,
      }
    }

    return {
      kind: "product",
      language: "en",
      verticalSlug: verticalSlug as VerticalSlug,
      categorySlug: categorySlug as CategorySlug,
      collectionSlug: collectionSlug as CollectionSlug,
      productSlug: productSlug as ProductSlug,
    }
  }

  return null
}

export function pathForState(state: RouteState): string {
  if (state.kind === "home") {
    return "/"
  }

  if (state.kind === "catalog") {
    const segments = [CATALOG_ROOT]
    if (state.verticalSlug) {
      segments.push(state.verticalSlug)
    }
    if (state.categorySlug) {
      segments.push(state.categorySlug)
    }
    if (state.collectionSlug) {
      segments.push(state.collectionSlug)
    }
    return `/${segments.join("/")}`
  }

  return `/${[
    CATALOG_ROOT,
    state.verticalSlug,
    state.categorySlug,
    state.collectionSlug,
    state.productSlug,
  ].join("/")}`
}

export function ensureLanguagePath(pathname: string, _language: Language) {
  void _language
  const parsed = parseRoute(pathname)
  if (parsed) {
    return pathForState(parsed)
  }

  if (ROOTS.has(pathname)) {
    return "/"
  }

  return stripLanguagePrefix(pathname)
}

export function switchLanguagePath(pathname: string, language: Language) {
  return ensureLanguagePath(pathname, language)
}

export function routeFromPath(pathname: string): RouteState {
  const parsed = parseRoute(pathname)
  if (parsed) {
    return parsed
  }

  return {
    kind: "home",
    language: "en",
  }
}

export function isCatalogPath(pathname: string) {
  const segments = pathname.split("/").filter(Boolean)
  return segments[0] === CATALOG_ROOT || (isLanguage(segments[0]) && segments[1] === CATALOG_ROOT)
}

export function supportedLanguageFromPath(pathname: string) {
  const route = parseRoute(pathname)
  return route?.language ?? null
}

export { languages }
