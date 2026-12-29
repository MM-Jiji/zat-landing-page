import { describe, expect, it } from "vitest"

import { buildEmailBody, buildEmailSubject, buildMailtoHref, buildWhatsAppHref, buildWhatsAppMessage } from "./contact"
import { products } from "./site-data"

describe("contact links", () => {
  const product = products[0]

  it("builds a WhatsApp message for a product in English", () => {
    expect(buildWhatsAppMessage("en", product)).toBe(
      "Hello ZAT.SOURCING, I am interested in Carrara White 60×60 (ref. carrara-white-60x60). Please contact me back."
    )
  })

  it("falls back to English for locales without a message file", () => {
    expect(buildWhatsAppMessage("fr", product)).toContain("Carrara White 60×60")
    expect(buildWhatsAppMessage("tr", product)).toContain("Carrara White 60×60")
  })

  it("builds a general inquiry WhatsApp message", () => {
    expect(buildWhatsAppMessage("en", undefined, "general")).toBe(
      "Hello ZAT.SOURCING, I would like to learn more about your services."
    )
  })

  it("builds a WhatsApp href with the official number and encoded message", () => {
    const href = buildWhatsAppHref("en", product)
    expect(href).toContain("wa.me/905431438876")
    expect(href).toContain(encodeURIComponent("Carrara White 60×60"))
  })

  it("builds an English email subject and body for a product", () => {
    expect(buildEmailSubject("en", product)).toBe("Product request: Carrara White 60×60")
    expect(buildEmailBody("en", product)).toContain(
      "I am interested in Carrara White 60×60 (ref. carrara-white-60x60)."
    )
  })

  it("builds a general inquiry email", () => {
    expect(buildEmailSubject("en", undefined, "general")).toBe(
      "ZAT.SOURCING information request"
    )
    expect(buildEmailBody("en", undefined, "general")).toContain(
      "I would like to receive more information about your services."
    )
  })

  it("builds a mailto href", () => {
    expect(buildMailtoHref("en", product)).toContain("mailto:zatsourcing@mail.com")
  })
})
