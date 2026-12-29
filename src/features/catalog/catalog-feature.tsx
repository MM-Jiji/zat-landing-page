import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { buttonVariants } from "@/components/ui/button"
import { getT } from "@/i18n"
import {
  getCategoriesForVertical,
  getCollection,
  getCollectionsForCategory,
  getFeaturedProducts,
  getProductsForCollection,
  getProductsForVertical,
  getVertical,
  verticals,
  type CategorySlug,
  type CollectionSlug,
  type Language,
  type VerticalSlug,
} from "@/shared/site-data"
import { pathForState } from "@/shared/navigation"
import { ContactButtons } from "@/shared/layout/contact-buttons"
import { ProductCard } from "@/shared/product-card"

type CatalogPageFeatureProps = {
  language: Language
  verticalSlug?: VerticalSlug
  categorySlug?: CategorySlug
  collectionSlug?: CollectionSlug
}

export function CatalogPageFeature({
  language,
  verticalSlug,
  categorySlug,
  collectionSlug,
}: CatalogPageFeatureProps) {
  const t = getT(language)

  if (!verticalSlug) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-3xl space-y-4">
          <Badge variant="secondary" className="w-fit uppercase tracking-[0.24em]">
            {t("catalog.badge")}
          </Badge>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            {t("catalog.chooseVerticalTitle")}
          </h1>
          <p className="text-lg leading-8 text-muted-foreground">
            {t("catalog.chooseVerticalBody")}
          </p>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {verticals.map((vertical) => (
            <Card key={vertical.slug} className="overflow-hidden border-border/70">
              <div className="aspect-4/3 overflow-hidden bg-muted/30">
                <img src={vertical.image} alt={t(`catalogData.verticals.${vertical.slug}.label`)} className="h-full w-full object-cover" />
              </div>
              <CardHeader>
                <Badge variant="outline" className="w-fit">{t(`catalogData.verticals.${vertical.slug}.label`)}</Badge>
                <CardTitle className="text-2xl">{t(`catalogData.verticals.${vertical.slug}.label`)}</CardTitle>
                <CardDescription className="leading-7">{t(`catalogData.verticals.${vertical.slug}.summary`)}</CardDescription>
              </CardHeader>
              <CardContent>
                <a
                  href={pathForState({ kind: "catalog", language, verticalSlug: vertical.slug })}
                  className={buttonVariants({ size: "lg" })}
                >
                  {t("catalog.explore")}
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    )
  }

  const vertical = getVertical(verticalSlug)
  if (!vertical) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Card className="border-border/70">
          <CardHeader>
            <CardTitle>
              {t("catalog.verticalNotFound")}
            </CardTitle>
            <CardDescription>
              {t("catalog.verticalNotFoundBody")}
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

  const categoriesForVertical = getCategoriesForVertical(vertical.slug)
  const productsInVertical = getProductsForVertical(vertical.slug)
  const activeCategory = categorySlug
    ? categoriesForVertical.find((item) => item.slug === categorySlug)
    : undefined
  const collectionsForCategory = categorySlug ? getCollectionsForCategory(categorySlug) : []
  const activeCollection = collectionSlug ? getCollection(collectionSlug) : undefined
  const productsForCollection = collectionSlug ? getProductsForCollection(collectionSlug) : []

  const visibleProducts = collectionSlug
    ? productsForCollection
    : categorySlug
      ? productsInVertical.filter((product) => product.categorySlug === categorySlug)
      : getFeaturedProducts(vertical.slug)

  return (
    <div className="space-y-12 pb-20">
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        <div className="max-w-3xl space-y-4">
          <Badge variant="secondary" className="w-fit uppercase tracking-[0.24em]">
            {t(`catalogData.verticals.${vertical.slug}.label`)}
          </Badge>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{t(`catalogData.verticals.${vertical.slug}.label`)}</h1>
          <p className="text-lg leading-8 text-muted-foreground">{t(`catalogData.verticals.${vertical.slug}.intro`)}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categoriesForVertical.map((category) => (
            <Card key={category.slug} className="border-border/70">
              <CardHeader>
                <Badge variant="outline" className="w-fit">{t(`catalogData.categories.${category.slug}.label`)}</Badge>
                <CardTitle className="text-xl">{t(`catalogData.categories.${category.slug}.label`)}</CardTitle>
                <CardDescription className="leading-7">{t(`catalogData.categories.${category.slug}.summary`)}</CardDescription>
              </CardHeader>
              <CardContent>
                <a
                  href={pathForState({ kind: "catalog", language, verticalSlug: vertical.slug, categorySlug: category.slug })}
                  className={buttonVariants({ variant: "outline" })}
                >
                  {t("catalog.view")}
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {categorySlug ? (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border/60 pb-5">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-primary">
                {t("catalog.categoryLabel")}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                {activeCategory ? t(`catalogData.categories.${activeCategory.slug}.label`) : categorySlug}
              </h2>
              {activeCategory && <p className="mt-2 max-w-2xl text-muted-foreground">{t(`catalogData.categories.${activeCategory.slug}.summary`)}</p>}
            </div>
            <a
              href={pathForState({ kind: "catalog", language, verticalSlug: vertical.slug })}
              className={buttonVariants({ variant: "ghost" })}
            >
              {t("common.backToVertical")}
            </a>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {collectionsForCategory.map((collection) => (
              <Card key={collection.slug} className="border-border/70">
                <CardHeader>
                  <Badge variant="secondary" className="w-fit">{t(`catalogData.collections.${collection.slug}.label`)}</Badge>
                  <CardTitle className="text-xl">{t(`catalogData.collections.${collection.slug}.label`)}</CardTitle>
                  <CardDescription className="leading-7">{t(`catalogData.collections.${collection.slug}.summary`)}</CardDescription>
                </CardHeader>
                <CardContent>
                  <a
                    href={pathForState({
                      kind: "catalog",
                      language,
                      verticalSlug: vertical.slug,
                      categorySlug,
                      collectionSlug: collection.slug,
                    })}
                    className={buttonVariants({ variant: "outline" })}
                  >
                    {t("catalog.seeProducts")}
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      ) : null}

      {collectionSlug ? (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border/60 pb-5">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-primary">
                {t("catalog.collectionLabel")}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                {activeCollection ? t(`catalogData.collections.${activeCollection.slug}.label`) : collectionSlug}
              </h2>
              {activeCollection && <p className="mt-2 max-w-2xl text-muted-foreground">{t(`catalogData.collections.${activeCollection.slug}.summary`)}</p>}
            </div>
            <a
              href={pathForState({ kind: "catalog", language, verticalSlug: vertical.slug, categorySlug })}
              className={buttonVariants({ variant: "ghost" })}
            >
              {t("common.backToCategory")}
            </a>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {productsForCollection.map((product) => (
              <ProductCard
                key={product.slug}
                language={language}
                product={product}
                href={pathForState({
                  kind: "product",
                  language,
                  verticalSlug: vertical.slug,
                  categorySlug: product.categorySlug,
                  collectionSlug,
                  productSlug: product.slug,
                })}
              />
            ))}
          </div>
        </section>
      ) : categorySlug ? (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border/60 pb-5">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-primary">
                {t("catalog.productsLabel")}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                {t("catalog.categoryProductsTitle")}
              </h2>
            </div>
            <a
              href={pathForState({ kind: "catalog", language, verticalSlug: vertical.slug })}
              className={buttonVariants({ variant: "ghost" })}
            >
              {t("common.backToVertical")}
            </a>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.slug}
                language={language}
                product={product}
                href={pathForState({
                  kind: "product",
                  language,
                  verticalSlug: vertical.slug,
                  categorySlug: product.categorySlug,
                  collectionSlug: product.collectionSlug,
                  productSlug: product.slug,
                })}
              />
            ))}
          </div>
        </section>
      ) : (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border/60 pb-5">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-primary">
                {t("catalog.featuredLabel")}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                {t("catalog.featuredTitle")}
              </h2>
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.slug}
                language={language}
                product={product}
                href={pathForState({
                  kind: "product",
                  language,
                  verticalSlug: vertical.slug,
                  categorySlug: product.categorySlug,
                  collectionSlug: product.collectionSlug,
                  productSlug: product.slug,
                })}
              />
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-border/70 bg-muted/30 p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">
                {t("catalog.noPublicPriceTitle")}
              </h3>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                {t("catalog.noPublicPriceBody")}
              </p>
            </div>
            <ContactButtons language={language} />
          </div>
        </div>
      </section>
    </div>
  )
}
