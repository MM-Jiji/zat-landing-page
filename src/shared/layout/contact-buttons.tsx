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
      <a
        href={buildWhatsAppHref(language, product)}
        className={buttonVariants({
          size: "lg",
          className:
            "bg-brand-gold text-primary-foreground shadow-[0_18px_35px_-24px_rgba(196,162,101,0.9)] hover:bg-[#d1b27a]",
        })}
      >
        WhatsApp
      </a>
      <a
        href={buildMailtoHref(language, product)}
        className={buttonVariants({
          variant: "outline",
          size: "lg",
          className:
            "border-brand-gold/55 bg-transparent text-brand-offwhite hover:bg-brand-gold/12 hover:text-brand-offwhite",
        })}
      >
        {emailLabel}
      </a>
    </div>
  )
}
