import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  getCategory,
  getCollection,
  getProduct,
  getRelatedProducts,
  getVertical,
  localize,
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
  const product = getProduct(productSlug)
  const vertical = getVertical(verticalSlug)

  if (!product || !vertical) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Card className="border-border/70">
          <CardHeader>
            <CardTitle>
              {language === "fr" ? "Produit introuvable" : language === "tr" ? "Ürün bulunamadı" : "Product not found"}
            </CardTitle>
            <CardDescription>
              {language === "fr"
                ? "Retournez au catalogue pour continuer la navigation."
                : language === "tr"
                  ? "Gezintiye devam etmek için kataloğa dönün."
                  : "Return to the catalog to continue browsing."}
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
              {language === "fr" ? "Produit introuvable" : language === "tr" ? "Ürün bulunamadı" : "Product not found"}
            </CardTitle>
            <CardDescription>
              {language === "fr"
                ? "Le produit ne correspond pas à l'URL demandée."
                : language === "tr"
                  ? "Ürün istenen URL ile eşleşmiyor."
                  : "The product does not match the requested URL."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <a href={pathForState({ kind: "catalog", language, verticalSlug })} className={buttonVariants({ variant: "outline" })}>
              {language === "fr" ? "Retour au catalogue" : language === "tr" ? "Kataloğa dön" : "Back to catalog"}
            </a>
          </CardContent>
        </Card>
      </section>
    )
  }

  const category = getCategory(product.categorySlug)
  const collection = getCollection(product.collectionSlug)
  const relatedProducts = getRelatedProducts(product.slug)

  return (
    <div className="space-y-12 pb-20">
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{localize(vertical.label, language)}</Badge>
            {category && <Badge variant="outline">{localize(category.label, language)}</Badge>}
            {collection && <Badge variant="outline">{localize(collection.label, language)}</Badge>}
            <Badge variant="outline">{localize(product.status, language)}</Badge>
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              {localize(product.title, language)}
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
              {localize(product.description, language)}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ContactButtons language={language} product={product} />
            <a
              href={pathForState({ kind: "catalog", language, verticalSlug })}
              className={buttonVariants({ variant: "ghost" })}
            >
              {language === "fr" ? "Retour vertical" : language === "tr" ? "Dikeye dön" : "Back to vertical"}
            </a>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {product.attributes.map((attribute) => (
              <Card key={localize(attribute.label, language)} className="border-border/70 bg-muted/20">
                <CardContent className="p-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                    {localize(attribute.label, language)}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{localize(attribute.value, language)}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Card className="overflow-hidden border-border/70">
          <div className="aspect-4/3 overflow-hidden bg-muted/30">
            <img src={product.image} alt={localize(product.title, language)} className="h-full w-full object-cover" />
          </div>
          <CardHeader>
            <CardTitle>{localize(product.title, language)}</CardTitle>
            <CardDescription className="leading-7">{localize(product.excerpt, language)}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-2xl border border-border/60 bg-muted/30 p-4 text-sm leading-7 text-muted-foreground">
              {language === "fr"
                ? "Le prix public n'est pas affiché. La fiche renvoie vers un contact direct qualifié."
                : language === "tr"
                  ? "Açık fiyat gösterilmez. Kart doğrudan nitelikli iletişime yönlendirir."
                  : "No public price is shown. The product card routes directly to qualified contact."}
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Separator className="mb-10" />
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border/60 pb-5">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-primary">
              {language === "fr" ? "Produits liés" : language === "tr" ? "İlgili ürünler" : "Related products"}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              {language === "fr"
                ? "Continuer à explorer des produits proches"
                : language === "tr"
                  ? "Yakın ürünleri keşfetmeye devam edin"
                  : "Continue exploring nearby products"}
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
