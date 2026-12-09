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
  pathname: string,
  navigatorLanguages: readonly string[] = [],
  storedLanguage?: string | null
): Language {
  const parsed = parseRoute(pathname)
  if (parsed) {
    return parsed.language
  }

  if (storedLanguage && isLanguage(storedLanguage)) {
    return storedLanguage
  }

  for (const candidate of navigatorLanguages) {
    const normalized = candidate.slice(0, 2).toLowerCase()
    if (isLanguage(normalized)) {
      return normalized
    }
  }

  return "en"
}

export function parseRoute(pathname: string): RouteState | null {
  const segments = pathname.split("/").filter(Boolean)
  if (segments.length === 0) {
    return null
  }

  const [languageSegment, section, verticalSlug, categorySlug, collectionSlug, productSlug] =
    segments

  if (!isLanguage(languageSegment)) {
    return null
  }

  const language = languageSegment

  if (!section) {
    return { kind: "home", language }
  }

  if (section === CATALOG_ROOT) {
    if (!verticalSlug) {
      return { kind: "catalog", language }
    }

    if (!categorySlug) {
      return {
        kind: "catalog",
        language,
        verticalSlug: verticalSlug as VerticalSlug,
      }
    }

    if (!collectionSlug) {
      return {
        kind: "catalog",
        language,
        verticalSlug: verticalSlug as VerticalSlug,
        categorySlug: categorySlug as CategorySlug,
      }
    }

    if (!productSlug) {
      return {
        kind: "catalog",
        language,
        verticalSlug: verticalSlug as VerticalSlug,
        categorySlug: categorySlug as CategorySlug,
        collectionSlug: collectionSlug as CollectionSlug,
      }
    }

    return {
      kind: "product",
      language,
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
    return `/${state.language}`
  }

  if (state.kind === "catalog") {
    const segments = [state.language, CATALOG_ROOT]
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
    state.language,
    CATALOG_ROOT,
    state.verticalSlug,
    state.categorySlug,
    state.collectionSlug,
    state.productSlug,
  ].join("/")}`
}

export function ensureLanguagePath(pathname: string, language: Language) {
  const parsed = parseRoute(pathname)
  if (parsed) {
    return pathname
  }

  if (ROOTS.has(pathname)) {
    return `/${language}`
  }

  return `/${language}${pathname.startsWith("/") ? pathname : `/${pathname}`}`
}

export function switchLanguagePath(pathname: string, language: Language) {
  const parsed = parseRoute(pathname)
  if (!parsed) {
    return `/${language}`
  }

  if (parsed.kind === "home") {
    return `/${language}`
  }

  if (parsed.kind === "catalog") {
    return pathForState({ ...parsed, language })
  }

  return pathForState({ ...parsed, language })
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
  return segments[1] === CATALOG_ROOT
}

export function supportedLanguageFromPath(pathname: string) {
  const route = parseRoute(pathname)
  return route?.language ?? null
}

export { languages }
