import { getT } from "@/i18n"

import { contact, type CatalogProduct } from "./site-data"

export type ContactIntent = "product" | "general"

export function buildWhatsAppHref(
  product?: CatalogProduct,
  intent: ContactIntent = "product"
) {
  const message = buildWhatsAppMessage(product, intent)
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function buildMailtoHref(
  product?: CatalogProduct,
  intent: ContactIntent = "product"
) {
  const subject = buildEmailSubject(product, intent)
  const body = buildEmailBody(product, intent)
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

function productTitle(t: ReturnType<typeof getT>, product: CatalogProduct) {
  return t(`catalogData.products.${product.slug}.title`)
}

export function buildWhatsAppMessage(
  product?: CatalogProduct,
  intent: ContactIntent = "product"
) {
  const t = getT()

  if (intent === "general" || !product) {
    return t("contact.whatsappGeneral")
  }

  return t("contact.whatsappProduct", {
    productTitle: productTitle(t, product),
    reference: product.slug,
  })
}

export function buildEmailSubject(
  product?: CatalogProduct,
  intent: ContactIntent = "product"
) {
  const t = getT()

  if (intent === "general" || !product) {
    return t("contact.emailGeneralSubject")
  }

  return t("contact.emailProductSubject", {
    productTitle: productTitle(t, product),
  })
}

export function buildEmailBody(
  product?: CatalogProduct,
  intent: ContactIntent = "product"
) {
  const t = getT()

  if (intent === "general" || !product) {
    return t("contact.emailGeneralBody")
  }

  return t("contact.emailProductBody", {
    productTitle: productTitle(t, product),
    reference: product.slug,
  })
}
