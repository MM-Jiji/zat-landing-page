import { isLanguage } from "./site-data"
import {
  type ProductSlug,
  type VerticalSlug,
  type CategorySlug,
  type CollectionSlug,
} from "./site-data"

export type RouteKind = "home" | "catalog" | "product"

export type RouteState =
  | {
      kind: "home"
    }
  | {
      kind: "catalog"
      verticalSlug?: VerticalSlug
      categorySlug?: CategorySlug
      collectionSlug?: CollectionSlug
    }
  | {
      kind: "product"
      verticalSlug: VerticalSlug
      categorySlug: CategorySlug
      collectionSlug: CollectionSlug
      productSlug: ProductSlug
    }

const CATALOG_ROOT = "catalog"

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
    return { kind: "home" }
  }

  if (section === CATALOG_ROOT) {
    if (!verticalSlug) {
      return { kind: "catalog" }
    }

    if (!categorySlug) {
      return {
        kind: "catalog",
        verticalSlug: verticalSlug as VerticalSlug,
      }
    }

    if (!collectionSlug) {
      return {
        kind: "catalog",
        verticalSlug: verticalSlug as VerticalSlug,
        categorySlug: categorySlug as CategorySlug,
      }
    }

    if (!productSlug) {
      return {
        kind: "catalog",
        verticalSlug: verticalSlug as VerticalSlug,
        categorySlug: categorySlug as CategorySlug,
        collectionSlug: collectionSlug as CollectionSlug,
      }
    }

    return {
      kind: "product",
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
