import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { getT } from "@/i18n"
import {
  getCategory,
  getCollection,
  getProduct,
  getRelatedProducts,
  getVertical,
  type CategorySlug,
  type CollectionSlug,
  type Language,
  type ProductSlug,
  type VerticalSlug,
} from "@/shared/site-data"
import { pathForState } from "@/shared/navigation"
import { ContactButtons } from "@/shared/layout/contact-buttons"
import { ProductCard } from "@/shared/product-card"

type ProductPageFeatureProps = {
  language: Language
  verticalSlug: VerticalSlug
  categorySlug?: CategorySlug
  collectionSlug?: CollectionSlug
  productSlug: ProductSlug
}

export function ProductPageFeature({
  language,
  verticalSlug,
  categorySlug,
  collectionSlug,
  productSlug,
}: ProductPageFeatureProps) {
  const t = getT(language)
  const product = getProduct(productSlug)
  const vertical = getVertical(verticalSlug)

  if (!product || !vertical) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Card className="border-border/70">
          <CardHeader>
            <CardTitle>
              {t("product.notFound")}
            </CardTitle>
            <CardDescription>
              {t("product.notFoundBody")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <a href={pathForState({ kind: "catalog", language })} className={buttonVariants({ variant: "outline" })}>
              {t("common.backToCatalog")}
            </a>
          </CardContent>
        </Card>
      </section>
    )
  }

  const routeMatches =
    product.verticalSlug === verticalSlug &&
    (!categorySlug || product.categorySlug === categorySlug) &&
    (!collectionSlug || product.collectionSlug === collectionSlug)

  if (!routeMatches) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Card className="border-border/70">
          <CardHeader>
            <CardTitle>
              {t("product.notFound")}
            </CardTitle>
            <CardDescription>
              {t("product.mismatchBody")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <a href={pathForState({ kind: "catalog", language, verticalSlug })} className={buttonVariants({ variant: "outline" })}>
              {t("common.backToCatalog")}
            </a>
          </CardContent>
        </Card>
      </section>
    )
  }

  const category = getCategory(product.categorySlug)
  const collection = getCollection(product.collectionSlug)
  const relatedProducts = getRelatedProducts(product.slug)
  const title = t(`catalogData.products.${product.slug}.title`)
  const excerpt = t(`catalogData.products.${product.slug}.excerpt`)
  const description = t(`catalogData.products.${product.slug}.description`)
  const status = t(`catalogData.products.${product.slug}.status`)

  return (
    <div className="space-y-12 pb-20">
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{t(`catalogData.verticals.${vertical.slug}.label`)}</Badge>
            {category && <Badge variant="outline">{t(`catalogData.categories.${category.slug}.label`)}</Badge>}
            {collection && <Badge variant="outline">{t(`catalogData.collections.${collection.slug}.label`)}</Badge>}
            <Badge variant="outline">{status}</Badge>
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              {title}
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
              {description}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ContactButtons language={language} product={product} />
            <a
              href={pathForState({ kind: "catalog", language, verticalSlug })}
              className={buttonVariants({ variant: "ghost" })}
            >
              {t("common.backToVertical")}
            </a>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {product.attributes.map((attribute) => (
              <Card key={`${attribute.label}-${attribute.value}`} className="border-border/70 bg-muted/20">
                <CardContent className="p-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                    {t(`catalogData.attributes.labels.${attribute.label}`)}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{t(`catalogData.attributes.values.${attribute.value}`)}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Card className="overflow-hidden border-border/70">
          <div className="aspect-4/3 overflow-hidden bg-muted/30">
            <img src={product.image} alt={title} className="h-full w-full object-cover" />
          </div>
          <CardHeader>
            <CardTitle>{title}</CardTitle>
            <CardDescription className="leading-7">{excerpt}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-2xl border border-border/60 bg-muted/30 p-4 text-sm leading-7 text-muted-foreground">
              {t("product.noPublicPriceNote")}
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Separator className="mb-10" />
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border/60 pb-5">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-primary">
              {t("product.relatedLabel")}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              {t("product.relatedTitle")}
            </h2>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {relatedProducts.map((related) => (
            <ProductCard
              key={related.slug}
              language={language}
              product={related}
              href={pathForState({
                kind: "product",
                language,
                verticalSlug: related.verticalSlug,
                categorySlug: related.categorySlug,
                collectionSlug: related.collectionSlug,
                productSlug: related.slug,
              })}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
