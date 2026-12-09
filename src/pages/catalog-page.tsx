import { CatalogPageFeature } from "@/features/catalog/catalog-feature"
import { type CategorySlug, type CollectionSlug, type Language, type VerticalSlug } from "@/shared/site-data"

type CatalogPageProps = {
  language: Language
  verticalSlug?: VerticalSlug
  categorySlug?: CategorySlug
  collectionSlug?: CollectionSlug
}

export function CatalogPage({ language, verticalSlug, categorySlug, collectionSlug }: CatalogPageProps) {
  return (
    <CatalogPageFeature
      language={language}
      verticalSlug={verticalSlug}
      categorySlug={categorySlug}
      collectionSlug={collectionSlug}
    />
  )
}
