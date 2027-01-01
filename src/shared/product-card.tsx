import { Link } from "react-router"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { buttonVariants } from "@/components/ui/button"
import { getT } from "@/i18n"
import { getCategory, type CatalogProduct } from "./site-data"
import { ContactButtons } from "./layout/contact-buttons"

type ProductCardProps = {
  product: CatalogProduct
  to: string
  showExcerpt?: boolean
}

export function ProductCard({ product, to, showExcerpt = true }: ProductCardProps) {
  const t = getT()
  const category = getCategory(product.categorySlug)
  const title = t(`catalogData.products.${product.slug}.title`)
  const excerpt = t(`catalogData.products.${product.slug}.excerpt`)

  return (
    <Card className="overflow-hidden border-border/70">
      <div className="aspect-4/3 overflow-hidden bg-muted/30">
        <img src={product.image} alt={title} className="h-full w-full object-cover" />
      </div>
      <CardHeader>
        <div className="flex flex-wrap gap-2">
          {category ? <Badge variant="secondary">{t(`catalogData.categories.${category.slug}.label`)}</Badge> : null}
        </div>
        <CardTitle>{title}</CardTitle>
        {showExcerpt ? <CardDescription className="leading-7">{excerpt}</CardDescription> : null}
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-3">
          <Link to={to} className={buttonVariants({ variant: "outline" })}>
            {t("common.viewProduct")}
          </Link>
          <ContactButtons product={product} />
        </div>
      </CardContent>
    </Card>
  )
}
