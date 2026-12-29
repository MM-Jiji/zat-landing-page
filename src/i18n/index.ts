import i18next from "i18next"

import { languages, type Language } from "@/shared/site-data"

import en from "./locales/en.json"

// Catalog copy keys are derived from each item's slug:
// catalogData.<verticals|categories|collections|products>.<slug>.<field>,
// catalogData.processSteps.<step>.<field>, catalogData.servicePillars.<index>.<field>,
// and catalogData.attributes.{labels|values}.<id> for product attribute entries.
i18next.init({
  lng: "en",
  fallbackLng: "en",
  supportedLngs: [...languages],
  resources: {
    en: { translation: en },
  },
  interpolation: {
    escapeValue: false,
  },
})

export function getT(language: Language) {
  return i18next.getFixedT(language)
}
