import { type ChangeEvent } from "react"

import { currentLanguage, getT, setLanguage } from "@/i18n"
import { cn } from "@/lib/utils"

import { languages, type Language } from "../site-data"

type LanguageSwitcherProps = {
  className?: string
}

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const t = getT()

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setLanguage(event.target.value as Language)
    window.location.reload()
  }

  return (
    <div className={cn("relative inline-flex items-center", className)}>
      <select
        aria-label={t("common.language")}
        className="h-9 appearance-none rounded-full border border-brand-gold/55 bg-background py-0 pl-4 pr-9 text-sm font-medium tracking-[0.12em] text-foreground shadow-sm outline-none transition focus-visible:border-brand-gold focus-visible:ring-3 focus-visible:ring-brand-gold/20"
        value={currentLanguage()}
        onChange={handleChange}
      >
        {[...languages].sort().map((language) => (
          <option key={language} value={language}>
            {language.toUpperCase()}
          </option>
        ))}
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
