import { buttonVariants } from "@/components/ui/button"
import { getT } from "@/i18n"
import { cn } from "@/lib/utils"
import { type CatalogProduct } from "../site-data"
import { buildMailtoHref, buildWhatsAppHref } from "../contact"

type ContactButtonsProps = {
  product?: CatalogProduct
  className?: string
}

export function ContactButtons({ product, className }: ContactButtonsProps) {
  const t = getT()

  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      <a
        href={buildWhatsAppHref(product)}
        className={buttonVariants({
          size: "lg",
          className:
            "bg-brand-gold text-primary-foreground shadow-[0_18px_35px_-24px_rgba(196,162,101,0.9)] hover:bg-[#d1b27a]",
        })}
      >
        {t("common.whatsapp")}
      </a>
      <a
        href={buildMailtoHref(product)}
        className={cn(
          buttonVariants({ variant: "outline", size: "lg" }),
          "border-brand-gold bg-transparent text-brand-offwhite hover:bg-brand-gold/12 hover:text-brand-offwhite"
        )}
      >
        {t("common.email")}
      </a>
    </div>
  )
}
