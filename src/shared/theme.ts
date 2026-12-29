export const COLOR_SCHEME_QUERY = "(prefers-color-scheme: dark)"

export type ResolvedTheme = "dark" | "light"

export function getSystemTheme(): ResolvedTheme {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return "light"
  }

  return window.matchMedia(COLOR_SCHEME_QUERY).matches ? "dark" : "light"
}
