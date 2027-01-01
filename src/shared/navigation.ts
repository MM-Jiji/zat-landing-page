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
