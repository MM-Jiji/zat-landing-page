import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { buttonVariants } from "@/components/ui/button"
import {
  getCategoriesForVertical,
  getCollection,
  getCollectionsForCategory,
  getFeaturedProducts,
  getProductsForCollection,
  getProductsForVertical,
  getVertical,
  localize,
  type CategorySlug,
  type CollectionSlug,
  type Language,
  type VerticalSlug,
  verticals,
} from "@/shared/site-data"
import { pathForState } from "@/shared/navigation"
import { ContactButtons } from "@/shared/layout/contact-buttons"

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
  if (!verticalSlug) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-3xl space-y-4">
          <Badge variant="secondary" className="w-fit uppercase tracking-[0.24em]">
            {language === "fr" ? "Catalogue" : language === "tr" ? "Katalog" : "Catalog"}
          </Badge>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            {language === "fr"
              ? "Choisissez une verticale pour commencer"
              : language === "tr"
                ? "Başlamak için bir dikey seçin"
                : "Choose a vertical to start"}
          </h1>
          <p className="text-lg leading-8 text-muted-foreground">
            {language === "fr"
              ? "Le catalogue commence par la branche commerciale puis descend vers les catégories, collections et produits."
              : language === "tr"
                ? "Katalog önce ticari dikeyden başlar, sonra kategorilere, koleksiyonlara ve ürünlere iner."
                : "The catalog starts at the business vertical and then moves down to categories, collections, and products."}
          </p>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {verticals.map((vertical) => (
            <Card key={vertical.slug} className="overflow-hidden border-border/70">
              <div className="aspect-4/3 overflow-hidden bg-muted/30">
                <img src={vertical.image} alt={localize(vertical.label, language)} className="h-full w-full object-cover" />
              </div>
              <CardHeader>
                <Badge variant="outline" className="w-fit">{localize(vertical.label, language)}</Badge>
                <CardTitle className="text-2xl">{localize(vertical.label, language)}</CardTitle>
                <CardDescription className="leading-7">{localize(vertical.summary, language)}</CardDescription>
              </CardHeader>
              <CardContent>
                <a
                  href={pathForState({ kind: "catalog", language, verticalSlug: vertical.slug })}
                  className={buttonVariants({ size: "lg" })}
                >
                  {language === "fr" ? "Explorer" : language === "tr" ? "İncele" : "Explore"}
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
              {language === "fr" ? "Verticale introuvable" : language === "tr" ? "Dikey bulunamadı" : "Vertical not found"}
            </CardTitle>
            <CardDescription>
              {language === "fr"
                ? "Retournez au catalogue principal pour poursuivre la navigation."
                : language === "tr"
                  ? "Gezintiye devam etmek için ana kataloğa dönün."
                  : "Return to the main catalog to continue browsing."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <a href={pathForState({ kind: "catalog", language })} className={buttonVariants({ variant: "outline" })}>
              {language === "fr" ? "Retour au catalogue" : language === "tr" ? "Kataloğa dön" : "Back to catalog"}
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
            {localize(vertical.label, language)}
          </Badge>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{localize(vertical.label, language)}</h1>
          <p className="text-lg leading-8 text-muted-foreground">{localize(vertical.intro, language)}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categoriesForVertical.map((category) => (
            <Card key={category.slug} className="border-border/70">
              <CardHeader>
                <Badge variant="outline" className="w-fit">{localize(category.label, language)}</Badge>
                <CardTitle className="text-xl">{localize(category.label, language)}</CardTitle>
                <CardDescription className="leading-7">{localize(category.summary, language)}</CardDescription>
              </CardHeader>
              <CardContent>
                <a
                  href={pathForState({ kind: "catalog", language, verticalSlug: vertical.slug, categorySlug: category.slug })}
                  className={buttonVariants({ variant: "outline" })}
                >
                  {language === "fr" ? "Voir" : language === "tr" ? "Gör" : "View"}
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
                {language === "fr" ? "Catégorie" : language === "tr" ? "Kategori" : "Category"}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                {activeCategory ? localize(activeCategory.label, language) : categorySlug}
              </h2>
              {activeCategory && <p className="mt-2 max-w-2xl text-muted-foreground">{localize(activeCategory.summary, language)}</p>}
            </div>
            <a
              href={pathForState({ kind: "catalog", language, verticalSlug: vertical.slug })}
              className={buttonVariants({ variant: "ghost" })}
            >
              {language === "fr" ? "Retour vertical" : language === "tr" ? "Dikeye dön" : "Back to vertical"}
            </a>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {collectionsForCategory.map((collection) => (
              <Card key={collection.slug} className="border-border/70">
                <CardHeader>
                  <Badge variant="secondary" className="w-fit">{localize(collection.label, language)}</Badge>
                  <CardTitle className="text-xl">{localize(collection.label, language)}</CardTitle>
                  <CardDescription className="leading-7">{localize(collection.summary, language)}</CardDescription>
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
                    {language === "fr" ? "Voir les produits" : language === "tr" ? "Ürünleri gör" : "See products"}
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
                {language === "fr" ? "Collection" : language === "tr" ? "Koleksiyon" : "Collection"}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                {activeCollection ? localize(activeCollection.label, language) : collectionSlug}
              </h2>
              {activeCollection && <p className="mt-2 max-w-2xl text-muted-foreground">{localize(activeCollection.summary, language)}</p>}
            </div>
            <a
              href={pathForState({ kind: "catalog", language, verticalSlug: vertical.slug, categorySlug })}
              className={buttonVariants({ variant: "ghost" })}
            >
              {language === "fr" ? "Retour catégorie" : language === "tr" ? "Kategoriye dön" : "Back to category"}
            </a>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {productsForCollection.map((product) => (
              <Card key={product.slug} className="overflow-hidden border-border/70">
                <div className="aspect-4/3 overflow-hidden bg-muted/30">
                  <img src={product.image} alt={localize(product.title, language)} className="h-full w-full object-cover" />
                </div>
                <CardHeader>
                  <Badge variant="outline" className="w-fit">{localize(product.status, language)}</Badge>
                  <CardTitle>{localize(product.title, language)}</CardTitle>
                  <CardDescription className="leading-7">{localize(product.excerpt, language)}</CardDescription>
                </CardHeader>
                <CardContent>
                  <a
                    href={pathForState({
                      kind: "product",
                      language,
                      verticalSlug: vertical.slug,
                      categorySlug: categorySlug!,
                      collectionSlug,
                      productSlug: product.slug,
                    })}
                    className={buttonVariants({ variant: "outline" })}
                  >
                    {language === "fr" ? "Voir le produit" : language === "tr" ? "Ürünü gör" : "View product"}
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      ) : categorySlug ? (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border/60 pb-5">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-primary">
                {language === "fr" ? "Produits" : language === "tr" ? "Ürünler" : "Products"}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                {language === "fr" ? "Produits de la catégorie" : language === "tr" ? "Kategori ürünleri" : "Category products"}
              </h2>
            </div>
            <a
              href={pathForState({ kind: "catalog", language, verticalSlug: vertical.slug })}
              className={buttonVariants({ variant: "ghost" })}
            >
              {language === "fr" ? "Retour vertical" : language === "tr" ? "Dikeye dön" : "Back to vertical"}
            </a>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visibleProducts.map((product) => (
              <Card key={product.slug} className="overflow-hidden border-border/70">
                <div className="aspect-4/3 overflow-hidden bg-muted/30">
                  <img src={product.image} alt={localize(product.title, language)} className="h-full w-full object-cover" />
                </div>
                <CardHeader>
                  <Badge variant="outline" className="w-fit">{localize(product.status, language)}</Badge>
                  <CardTitle>{localize(product.title, language)}</CardTitle>
                  <CardDescription className="leading-7">{localize(product.excerpt, language)}</CardDescription>
                </CardHeader>
                <CardContent>
                  <a
                    href={pathForState({
                      kind: "product",
                      language,
                      verticalSlug: vertical.slug,
                      categorySlug,
                      collectionSlug: product.collectionSlug,
                      productSlug: product.slug,
                    })}
                    className={buttonVariants({ variant: "outline" })}
                  >
                    {language === "fr" ? "Voir le produit" : language === "tr" ? "Ürünü gör" : "View product"}
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      ) : (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border/60 pb-5">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-primary">
                {language === "fr" ? "Produits vedettes" : language === "tr" ? "Öne çıkan ürünler" : "Featured products"}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                {language === "fr"
                  ? "Sélection rapide dans cette verticale"
                  : language === "tr"
                    ? "Bu dikeyde hızlı seçim"
                    : "Quick picks in this vertical"}
              </h2>
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visibleProducts.map((product) => (
              <Card key={product.slug} className="overflow-hidden border-border/70">
                <div className="aspect-4/3 overflow-hidden bg-muted/30">
                  <img src={product.image} alt={localize(product.title, language)} className="h-full w-full object-cover" />
                </div>
                <CardHeader>
                  <Badge variant="outline" className="w-fit">{localize(product.status, language)}</Badge>
                  <CardTitle>{localize(product.title, language)}</CardTitle>
                  <CardDescription className="leading-7">{localize(product.excerpt, language)}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-border/70 bg-muted/30 p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">
                {language === "fr"
                  ? "Pas de prix public: la conversation commence ici"
                  : language === "tr"
                    ? "Açık fiyat yok: görüşme burada başlar"
                    : "No public price: the conversation starts here"}
              </h3>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                {language === "fr"
                  ? "Chaque produit renvoie vers WhatsApp ou email pour un échange qualifié avec l'équipe."
                  : language === "tr"
                    ? "Her ürün, ekip ile nitelikli bir görüşme için WhatsApp veya e-postaya yönlendirir."
                    : "Every product routes to WhatsApp or email for a qualified exchange with the team."}
              </p>
            </div>
            <ContactButtons language={language} />
          </div>
        </div>
      </section>
    </div>
  )
}
