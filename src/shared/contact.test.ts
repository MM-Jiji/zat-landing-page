import { describe, expect, it } from "vitest"

import { buildEmailBody, buildEmailSubject, buildWhatsAppHref, buildWhatsAppMessage } from "./contact"
import { products } from "./site-data"

describe("contact links", () => {
  const product = products[0]

  it("builds a localized WhatsApp message for a product", () => {
    expect(buildWhatsAppMessage("fr", product)).toContain("Carrara White 60×60")
  })

  it("builds a WhatsApp href with the official number", () => {
    expect(buildWhatsAppHref("en", product)).toContain("wa.me/905431438876")
  })

  it("builds a localized email subject", () => {
    expect(buildEmailSubject("tr", product)).toContain("Ürün talebi")
  })

  it("builds a localized email body", () => {
    expect(buildEmailBody("en", product)).toContain("I am interested in")
  })
})
