import { describe, expect, it } from "vitest"

import {
  categories,
  collections,
  processSteps,
  products,
  servicePillars,
  verticals,
} from "@/shared/site-data"

import { getT } from "./index"
import en from "./locales/en.json"

function hasMessage(messages: unknown, path: string) {
  const value = path.split(".").reduce<unknown>(
    (node, part) =>
      node !== null && typeof node === "object"
        ? (node as Record<string, unknown>)[part]
        : undefined,
    messages
  )
  return typeof value === "string" && value.length > 0
}

describe("i18n", () => {
  it("resolves representative keys from every namespace in English", () => {
    const t = getT("en")

    expect(t("common.skipToContent")).toBe("Skip to content")
    expect(t("nav.home")).toBe("Home")
    expect(t("footer.quickLinks")).toBe("Quick links")
    expect(t("home.heroHeadline")).toContain("Modern sourcing, built for serious buyers.")
    expect(t("catalog.badge")).toBe("Catalog")
    expect(t("product.notFound")).toBe("Product not found")
    expect(t("contact.emailGeneralSubject")).toBe("ZAT.SOURCING information request")
    expect(t("catalogData.verticals.construction.label")).toBe(
      "Building & Interior Materials"
    )
    expect(t("catalogData.products.carrara-white-60x60.title")).toBe(
      "Carrara White 60×60"
    )
    expect(t("catalogData.verticals.cosmetics.label")).toBe("Cosmetics")
    expect(t("catalogData.verticals.cosmetics.intro")).toBeTruthy()
    expect(t("catalogData.categories.skincare.label")).toBe("Skincare")
    expect(t("catalogData.products.vitamin-c-serum-30ml.title")).toBeTruthy()
  })

  it("falls back to English for languages without a locale file", () => {
    const expected = getT("en")("home.heroHeadline")

    expect(getT("fr")("home.heroHeadline")).toBe(expected)
    expect(getT("tr")("home.heroHeadline")).toBe(expected)
    expect(getT("fr")("catalogData.products.carrara-white-60x60.title")).toBe(
      "Carrara White 60×60"
    )
    expect(getT("fr")("catalogData.verticals.cosmetics.label")).toBe("Cosmetics")
    expect(getT("tr")("catalogData.verticals.cosmetics.label")).toBe("Cosmetics")
    expect(getT("fr")("catalogData.products.vitamin-c-serum-30ml.title")).toBe(
      getT("en")("catalogData.products.vitamin-c-serum-30ml.title")
    )
  })

  it("interpolates variables into messages", () => {
    expect(getT("en")("footer.copyright", { year: 2026 })).toBe(
      "©2026 ZAT.SOURCING. All rights reserved."
    )
    expect(
      getT("en")("contact.whatsappProduct", {
        productTitle: "Carrara White 60×60",
        reference: "carrara-white-60x60",
      })
    ).toBe(
      "Hello ZAT.SOURCING, I am interested in Carrara White 60×60 (ref. carrara-white-60x60). Please contact me back."
    )
  })

  it("has an English message for every catalog entry referenced by site data", () => {
    for (const vertical of verticals) {
      for (const field of ["label", "summary", "intro"]) {
        expect(
          hasMessage(en, `catalogData.verticals.${vertical.slug}.${field}`),
          `catalogData.verticals.${vertical.slug}.${field}`
        ).toBe(true)
      }
    }

    for (const category of categories) {
      for (const field of ["label", "summary"]) {
        expect(
          hasMessage(en, `catalogData.categories.${category.slug}.${field}`),
          `catalogData.categories.${category.slug}.${field}`
        ).toBe(true)
      }
    }

    for (const collection of collections) {
      for (const field of ["label", "summary"]) {
        expect(
          hasMessage(en, `catalogData.collections.${collection.slug}.${field}`),
          `catalogData.collections.${collection.slug}.${field}`
        ).toBe(true)
      }
    }

    for (const product of products) {
      for (const field of ["title", "excerpt", "description", "status"]) {
        expect(
          hasMessage(en, `catalogData.products.${product.slug}.${field}`),
          `catalogData.products.${product.slug}.${field}`
        ).toBe(true)
      }
      for (const attribute of product.attributes) {
        expect(
          hasMessage(en, `catalogData.attributes.labels.${attribute.label}`),
          `catalogData.attributes.labels.${attribute.label}`
        ).toBe(true)
        expect(
          hasMessage(en, `catalogData.attributes.values.${attribute.value}`),
          `catalogData.attributes.values.${attribute.value}`
        ).toBe(true)
      }
    }

    for (const step of processSteps) {
      for (const field of ["title", "body"]) {
        expect(
          hasMessage(en, `catalogData.processSteps.${step.step}.${field}`),
          `catalogData.processSteps.${step.step}.${field}`
        ).toBe(true)
      }
    }

    for (const index of servicePillars) {
      for (const field of ["title"]) {
        expect(
          hasMessage(en, `catalogData.servicePillars.${index}.${field}`),
          `catalogData.servicePillars.${index}.${field}`
        ).toBe(true)
      }
    }
  })
})
