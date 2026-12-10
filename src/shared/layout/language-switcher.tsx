import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { languages, type Language } from "../site-data"

type LanguageSwitcherProps = {
  language: Language
  onLanguageChange: (language: Language) => void
}

export function LanguageSwitcher({ language, onLanguageChange }: LanguageSwitcherProps) {
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-border bg-background p-1 shadow-sm">
      {languages.map((item) => (
        <Button
          key={item}
          type="button"
          variant={language === item ? "default" : "ghost"}
          size="xs"
          className={cn("rounded-full px-3", language === item && "shadow-none")}
          onClick={() => onLanguageChange(item)}
        >
          {item.toUpperCase()}
        </Button>
      ))}
    </div>
  )
}
