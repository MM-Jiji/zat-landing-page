import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { type Language, type CatalogProduct } from "../site-data"
import { buildMailtoHref, buildWhatsAppHref } from "../contact"

type ContactButtonsProps = {
  language: Language
  product?: CatalogProduct
  className?: string
}

export function ContactButtons({ language, product, className }: ContactButtonsProps) {
  const emailLabel = language === "tr" ? "E-posta" : language === "fr" ? "E-mail" : "Email"

  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      <a href={buildWhatsAppHref(language, product)} className={buttonVariants({ size: "lg" })}>
        WhatsApp
      </a>
      <a
        href={buildMailtoHref(language, product)}
        className={buttonVariants({ variant: "outline", size: "lg" })}
      >
        {emailLabel}
      </a>
    </div>
  )
}
