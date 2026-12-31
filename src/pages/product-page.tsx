import { ProductPageFeature } from "@/features/catalog/product-feature"
import { type CategorySlug, type CollectionSlug, type ProductSlug, type VerticalSlug } from "@/shared/site-data"

type ProductPageProps = {
  verticalSlug: VerticalSlug
  categorySlug?: CategorySlug
  collectionSlug?: CollectionSlug
  productSlug: ProductSlug
}

export function ProductPage({ verticalSlug, categorySlug, collectionSlug, productSlug }: ProductPageProps) {
  return (
    <ProductPageFeature
      verticalSlug={verticalSlug}
      categorySlug={categorySlug}
      collectionSlug={collectionSlug}
      productSlug={productSlug}
    />
  )
}
