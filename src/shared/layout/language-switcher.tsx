import { type ChangeEvent } from "react"

import { type Language } from "../site-data"

type LanguageSwitcherProps = {
  language: Language
  onLanguageChange: (language: Language) => void
}

export function LanguageSwitcher({ language, onLanguageChange }: LanguageSwitcherProps) {
  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onLanguageChange(event.target.value as Language)
  }

  return (
    <div className="relative inline-flex items-center">
      <select
        aria-label="Language"
        className="h-8 appearance-none rounded-full border border-border bg-background py-0 pl-4 pr-9 text-sm font-medium tracking-[0.12em] text-foreground shadow-sm outline-none transition focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
        value={language}
        onChange={handleChange}
      >
        <option value="en">EN</option>
        <option value="en">TUR</option>
        <option value="en">FR</option>
      </select>
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-muted-foreground">
        ▾
      </span>
    </div>
  )
}
