import { useEffect, useState } from "react"

import { Moon, Sun } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useTheme } from "@/components/theme-provider"
import { getT } from "@/i18n"

import { type Language } from "../site-data"

const COLOR_SCHEME_QUERY = "(prefers-color-scheme: dark)"

type ResolvedTheme = "dark" | "light"

function readSystemTheme(): ResolvedTheme {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return "light"
  }

  return window.matchMedia(COLOR_SCHEME_QUERY).matches ? "dark" : "light"
}

type ThemeToggleProps = {
  language: Language
}

export function ThemeToggle({ language }: ThemeToggleProps) {
  const t = getT(language)
  const { theme, setTheme } = useTheme()
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(readSystemTheme)

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return undefined
    }

    const mediaQuery = window.matchMedia(COLOR_SCHEME_QUERY)
    const handleChange = () => {
      setSystemTheme(mediaQuery.matches ? "dark" : "light")
    }

    handleChange()
    mediaQuery.addEventListener("change", handleChange)

    return () => {
      mediaQuery.removeEventListener("change", handleChange)
    }
  }, [])

  const resolvedTheme: ResolvedTheme = theme === "system" ? systemTheme : theme
  const isDark = resolvedTheme === "dark"

  const handleToggle = () => {
    setTheme(isDark ? "light" : "dark")
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      className="border-brand-gold/55 bg-background text-foreground shadow-sm hover:bg-brand-gold/10"
      aria-label={
        isDark
          ? t("common.theme.toggleToLight")
          : t("common.theme.toggleToDark")
      }
      onClick={handleToggle}
    >
      {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </Button>
  )
}
