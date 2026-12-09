import {
  contact,
  localize,
  type Language,
  type CatalogProduct,
} from "./site-data"

export type ContactIntent = "product" | "general"

export function buildWhatsAppHref(
  language: Language,
  product?: CatalogProduct,
  intent: ContactIntent = "product"
) {
  const message = buildWhatsAppMessage(language, product, intent)
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function buildMailtoHref(
  language: Language,
  product?: CatalogProduct,
  intent: ContactIntent = "product"
) {
  const subject = buildEmailSubject(language, product, intent)
  const body = buildEmailBody(language, product, intent)
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function buildWhatsAppMessage(
  language: Language,
  product?: CatalogProduct,
  intent: ContactIntent = "product"
) {
  if (intent === "general" || !product) {
    return language === "fr"
      ? "Bonjour ZAT.SOURCING, je souhaite en savoir plus sur vos services."
      : language === "tr"
        ? "Merhaba ZAT.SOURCING, hizmetleriniz hakkında daha fazla bilgi almak istiyorum."
        : "Hello ZAT.SOURCING, I would like to learn more about your services."
  }

  const title = localize(product.title, language)
  const reference = product.slug
  const body =
    language === "fr"
      ? `Bonjour ZAT.SOURCING, je suis intéressé(e) par ${title} (réf. ${reference}). Merci de me recontacter.`
      : language === "tr"
        ? `Merhaba ZAT.SOURCING, ${title} (${reference}) ile ilgileniyorum. Lütfen benimle tekrar iletişime geçin.`
        : `Hello ZAT.SOURCING, I am interested in ${title} (ref. ${reference}). Please contact me back.`

  return body
}

export function buildEmailSubject(
  language: Language,
  product?: CatalogProduct,
  intent: ContactIntent = "product"
) {
  if (intent === "general" || !product) {
    return localize(
      {
        fr: "Demande d'information ZAT.SOURCING",
        en: "ZAT.SOURCING information request",
        tr: "ZAT.SOURCING bilgi talebi",
      },
      language
    )
  }

  const title = localize(product.title, language)
  return localize(
    {
      fr: `Demande produit: ${title}`,
      en: `Product request: ${title}`,
      tr: `Ürün talebi: ${title}`,
    },
    language
  )
}

export function buildEmailBody(
  language: Language,
  product?: CatalogProduct,
  intent: ContactIntent = "product"
) {
  if (intent === "general" || !product) {
    return localize(
      {
        fr: "Bonjour ZAT.SOURCING,\n\nJe souhaite recevoir plus d'informations sur vos services.",
        en: "Hello ZAT.SOURCING,\n\nI would like to receive more information about your services.",
        tr: "Merhaba ZAT.SOURCING,\n\nHizmetleriniz hakkında daha fazla bilgi almak istiyorum.",
      },
      language
    )
  }

  const title = localize(product.title, language)
  const reference = product.slug
  return localize(
    {
      fr: `Bonjour ZAT.SOURCING,\n\nJe suis intéressé(e) par ${title} (réf. ${reference}).\nMerci de me recontacter.`,
      en: `Hello ZAT.SOURCING,\n\nI am interested in ${title} (ref. ${reference}).\nPlease contact me back.`,
      tr: `Merhaba ZAT.SOURCING,\n\n${title} (${reference}) ile ilgileniyorum.\nLütfen benimle tekrar iletişime geçin.`,
    },
    language
  )
}
