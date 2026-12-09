import { ProductPageFeature } from "@/features/catalog/product-feature"
import { type Language, type ProductSlug, type VerticalSlug } from "@/shared/site-data"

type ProductPageProps = {
  language: Language
  verticalSlug: VerticalSlug
  productSlug: ProductSlug
}

export function ProductPage({ language, verticalSlug, productSlug }: ProductPageProps) {
  return <ProductPageFeature language={language} verticalSlug={verticalSlug} productSlug={productSlug} />
}
