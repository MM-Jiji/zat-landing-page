import { describe, expect, it } from "vitest"

import { buildEmailBody, buildEmailSubject, buildMailtoHref, buildWhatsAppHref, buildWhatsAppMessage } from "./contact"
import { products } from "./site-data"

describe("contact links", () => {
  const product = products[0]

  it("builds a WhatsApp message for a product", () => {
    expect(buildWhatsAppMessage(product)).toBe(
      "Hello ZAT.SOURCING, I am interested in Carrara White 60×60 (ref. carrara-white-60x60). Please contact me back."
    )
  })

  it("builds a general inquiry WhatsApp message", () => {
    expect(buildWhatsAppMessage(undefined, "general")).toBe(
      "Hello ZAT.SOURCING, I would like to learn more about your services."
    )
  })

  it("builds a WhatsApp href with the official number and encoded message", () => {
    const href = buildWhatsAppHref(product)
    expect(href).toContain("wa.me/905431438876")
    expect(href).toContain(encodeURIComponent("Carrara White 60×60"))
  })

  it("builds an email subject and body for a product", () => {
    expect(buildEmailSubject(product)).toBe("Product request: Carrara White 60×60")
    expect(buildEmailBody(product)).toContain(
      "I am interested in Carrara White 60×60 (ref. carrara-white-60x60)."
    )
  })

  it("builds a general inquiry email", () => {
    expect(buildEmailSubject(undefined, "general")).toBe(
      "ZAT.SOURCING information request"
    )
    expect(buildEmailBody(undefined, "general")).toContain(
      "I would like to receive more information about your services."
    )
  })

  it("builds a mailto href", () => {
    expect(buildMailtoHref(product)).toContain("mailto:zatsourcing@mail.com")
  })
})
