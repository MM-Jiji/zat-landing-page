import i18next from "i18next"

import { isLanguage, languages, type Language } from "@/shared/site-data"

import en from "./locales/en.json"

const LANGUAGE_STORAGE_KEY = "i18nextLng"

function storedLanguage(): Language | undefined {
  if (typeof localStorage === "undefined") {
    return undefined
  }
  const value = localStorage.getItem(LANGUAGE_STORAGE_KEY)
  return value !== null && isLanguage(value) ? value : undefined
}

// Catalog copy keys are derived from each item's slug:
// catalogData.<verticals|categories|collections|products>.<slug>.<field>,
// catalogData.processSteps.<step>.<field>, catalogData.servicePillars.<index>.<field>,
// and catalogData.attributes.{labels|values}.<id> for product attribute entries.
i18next.init({
  lng: storedLanguage() ?? "en",
  fallbackLng: "en",
  supportedLngs: [...languages],
  resources: {
    en: { translation: en },
  },
  interpolation: {
    escapeValue: false,
  },
})

export function getT(language?: Language) {
  return i18next.getFixedT(language ?? i18next.language)
}

export function currentLanguage(): Language {
  return isLanguage(i18next.language) ? i18next.language : "en"
}

export function setLanguage(language: Language) {
  localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
}
