import { ProductPageFeature } from "@/features/catalog/product-feature"
import { type CategorySlug, type CollectionSlug, type Language, type ProductSlug, type VerticalSlug } from "@/shared/site-data"

type ProductPageProps = {
  language: Language
  verticalSlug: VerticalSlug
  categorySlug?: CategorySlug
  collectionSlug?: CollectionSlug
  productSlug: ProductSlug
}

export function ProductPage({ language, verticalSlug, categorySlug, collectionSlug, productSlug }: ProductPageProps) {
  return (
    <ProductPageFeature
      language={language}
      verticalSlug={verticalSlug}
      categorySlug={categorySlug}
      collectionSlug={collectionSlug}
      productSlug={productSlug}
    />
  )
}
