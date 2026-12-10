import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { buttonVariants } from "@/components/ui/button"
import { buildMailtoHref, buildWhatsAppHref } from "./contact"
import { getCategory, localize, type CatalogProduct, type Language } from "./site-data"

type ProductCardProps = {
  language: Language
  product: CatalogProduct
  href: string
  showExcerpt?: boolean
}

export function ProductCard({ language, product, href, showExcerpt = true }: ProductCardProps) {
  const category = getCategory(product.categorySlug)

  return (
    <Card className="overflow-hidden border-border/70">
      <div className="aspect-4/3 overflow-hidden bg-muted/30">
        <img src={product.image} alt={localize(product.title, language)} className="h-full w-full object-cover" />
      </div>
      <CardHeader>
        <div className="flex flex-wrap gap-2">
          {category ? <Badge variant="secondary">{localize(category.label, language)}</Badge> : null}
          <Badge variant="outline" className="w-fit">
            {localize(product.status, language)}
          </Badge>
        </div>
        <CardTitle>{localize(product.title, language)}</CardTitle>
        {showExcerpt ? <CardDescription className="leading-7">{localize(product.excerpt, language)}</CardDescription> : null}
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-3">
          <a href={href} className={buttonVariants({ variant: "outline" })}>
            {language === "fr" ? "Voir le produit" : language === "tr" ? "Ürünü gör" : "View product"}
          </a>
          <a href={buildWhatsAppHref(language, product)} className={buttonVariants()}>
            WhatsApp
          </a>
          <a href={buildMailtoHref(language, product)} className={buttonVariants({ variant: "outline" })}>
            Email
          </a>
        </div>
      </CardContent>
    </Card>
  )
}
