import { type ChangeEvent } from "react"

import { getT } from "@/i18n"
import { cn } from "@/lib/utils"

import { type Language } from "../site-data"

type LanguageSwitcherProps = {
  language: Language
  onLanguageChange: (language: Language) => void
  className?: string
}

export function LanguageSwitcher({ language, onLanguageChange, className }: LanguageSwitcherProps) {
  const t = getT(language)

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onLanguageChange(event.target.value as Language)
  }

  return (
    <div className={cn("relative inline-flex items-center", className)}>
      <select
        aria-label={t("common.language")}
        className="h-9 appearance-none rounded-full border border-brand-gold/55 bg-background py-0 pl-4 pr-9 text-sm font-medium tracking-[0.12em] text-foreground shadow-sm outline-none transition focus-visible:border-brand-gold focus-visible:ring-3 focus-visible:ring-brand-gold/20"
        value={language}
        onChange={handleChange}
      >
        <option value="en">EN</option>
        <option value="fr">FR</option>
        <option value="tr">TR</option>
      </select>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-foreground/70"
      >
        ▾
      </span>
    </div>
  )
}
