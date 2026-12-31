import { CatalogPageFeature } from "@/features/catalog/catalog-feature"
import { type CategorySlug, type CollectionSlug, type VerticalSlug } from "@/shared/site-data"

type CatalogPageProps = {
  verticalSlug?: VerticalSlug
  categorySlug?: CategorySlug
  collectionSlug?: CollectionSlug
}

export function CatalogPage({ verticalSlug, categorySlug, collectionSlug }: CatalogPageProps) {
  return (
    <CatalogPageFeature
      verticalSlug={verticalSlug}
      categorySlug={categorySlug}
      collectionSlug={collectionSlug}
    />
  )
}
