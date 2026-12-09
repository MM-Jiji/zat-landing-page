import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { type Language } from "../site-data"

type LanguageSwitcherProps = {
  language: Language
  onLanguageChange: (language: Language) => void
}

const languages = [
  { code: "fr", label: "FR" },
  { code: "en", label: "EN" },
  { code: "tr", label: "TR" },
] as const

export function LanguageSwitcher({ language, onLanguageChange }: LanguageSwitcherProps) {
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-border bg-background p-1 shadow-sm">
      {languages.map((item) => (
        <Button
          key={item.code}
          type="button"
          variant={language === item.code ? "default" : "ghost"}
          size="xs"
          className={cn("rounded-full px-3", language === item.code && "shadow-none")}
          onClick={() => onLanguageChange(item.code)}
        >
          {item.label}
        </Button>
      ))}
    </div>
  )
}
