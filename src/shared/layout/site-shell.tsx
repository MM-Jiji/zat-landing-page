import { type ReactNode, useState } from "react"

import { Menu, X } from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
} from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { ContactButtons } from "./contact-buttons"
import { LanguageSwitcher } from "./language-switcher"
import { contact, localize, siteCopy, socialLinks, type Language } from "../site-data"

export type SiteShellProps = {
  language: Language
  onLanguageChange: (language: Language) => void
  homeHref: string
  contactHref: string
  children: ReactNode
}

const primaryNavLinks = [
  { href: "home", label: "Home" },
  { href: "about", label: "About" },
  { href: "catalog", label: "Catalog" },
  { href: "services", label: "Services" },
  { href: "process", label: "Our Process" },
] as const

type MobileNavigationProps = {
  language: Language
  onLanguageChange: (language: Language) => void
  homeHref: string
  contactHref: string
}

function MobileNavigation({
  language,
  onLanguageChange,
  homeHref,
  contactHref,
}: MobileNavigationProps) {
  const [open, setOpen] = useState(false)

  const handleLanguageChange = (nextLanguage: Language) => {
    onLanguageChange(nextLanguage)
    setOpen(false)
  }

  const closeSheet = () => setOpen(false)

  return (
    <div className="flex items-center gap-2 xl:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="border-brand-gold/55 bg-background text-foreground shadow-sm hover:bg-brand-gold/10"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="primary-navigation-sheet"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </Button>

        <SheetContent
          side="top"
          id="primary-navigation-sheet"
          aria-label="Primary navigation"
          className="rounded-none border-x-0 border-t-0 border-brand-gold px-4 pb-6 pt-4 sm:px-6"
        >
          <div className="mx-auto max-w-7xl">
            <div className="flex items-start justify-between gap-4 border-b-[3px] border-brand-gold pb-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-primary">
                  Navigation
                </p>
                <p className="max-w-sm text-sm leading-6 text-foreground/72">
                  Jump to a section or switch language.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <LanguageSwitcher
                  language={language}
                  onLanguageChange={handleLanguageChange}
                />
                <SheetClose
                  className={buttonVariants({
                    variant: "outline",
                    size: "icon",
                    className:
                      "border-brand-gold/55 bg-background text-foreground hover:bg-brand-gold/10",
                  })}
                  aria-label="Close navigation menu"
                >
                  <X className="size-4" />
                </SheetClose>
              </div>
            </div>

            <nav aria-label="Mobile primary" className="mt-5 grid gap-2 sm:grid-cols-2">
              {primaryNavLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href === "home" ? homeHref : `${homeHref}#${link.href}`}
                  className={buttonVariants({
                    variant: "ghost",
                    size: "lg",
                    className:
                      "justify-start rounded-[1.1rem] border border-brand-gold/20 bg-[rgba(18,53,44,0.04)] px-4 text-left text-sm uppercase tracking-[0.18em] text-foreground hover:bg-brand-gold/12 hover:text-foreground",
                  })}
                  onClick={closeSheet}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={contactHref}
                className={buttonVariants({
                  variant: "default",
                  size: "lg",
                  className:
                    "justify-start rounded-[1.1rem] bg-brand-forest px-4 text-left text-sm uppercase tracking-[0.18em] text-[#f4f4f2] hover:bg-[#21483f]",
                })}
                onClick={closeSheet}
              >
                Contact
              </a>
            </nav>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}

export function SiteShell({
  language,
  onLanguageChange,
  homeHref,
  contactHref,
  children,
}: SiteShellProps) {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <a
        href="#content"
        className="sr-only rounded-full bg-brand-forest px-4 py-2 text-brand-offwhite focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b-[3px] border-brand-gold bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <a href={homeHref} className="flex items-center gap-3">
            <img
              src="/assets/monogram-zat.svg"
              alt="ZAT.SOURCING"
              className="h-10 w-8 shrink-0 object-contain"
            />
            <div className="leading-tight">
              <div className="font-heading text-lg tracking-[0.18em] text-foreground">
                <span className="text-primary">ZAT.</span>SOURCING
              </div>
              <div className="text-xs uppercase tracking-[0.24em] text-foreground/70">
                {siteCopy.slogan.en}
              </div>
            </div>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-2 xl:flex">
            {primaryNavLinks.map((link) => (
              <a
                key={link.href}
                href={link.href === "home" ? homeHref : `${homeHref}#${link.href}`}
                className={buttonVariants({
                  variant: "ghost",
                  size: "sm",
                  className:
                    "rounded-full px-3 text-xs uppercase tracking-[0.18em] text-foreground hover:bg-brand-gold/12 hover:text-foreground",
                })}
              >
                {link.label}
              </a>
            ))}
            <a
              href={contactHref}
              className={buttonVariants({
                variant: "ghost",
                size: "sm",
                className:
                  "rounded-full px-3 text-xs uppercase tracking-[0.18em] text-foreground hover:bg-brand-gold/12 hover:text-foreground",
              })}
            >
              Contact
            </a>
          </nav>

          <div className="hidden items-center gap-2 xl:flex">
            <LanguageSwitcher
              language={language}
              onLanguageChange={onLanguageChange}
            />
          </div>

          <MobileNavigation
            contactHref={contactHref}
            homeHref={homeHref}
            language={language}
            onLanguageChange={onLanguageChange}
          />
        </div>
      </header>

      <main id="content">{children}</main>

      <footer className="border-t-[3px] border-brand-gold bg-brand-forest text-brand-offwhite">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div className="space-y-4">
            <a href={homeHref} className="flex items-center gap-3">
              <img
                src="/assets/monogram-zat.svg"
                alt="ZAT.SOURCING"
                className="h-11 w-9 object-contain"
              />
              <div>
                <div className="font-heading text-lg tracking-[0.18em] text-brand-offwhite">
                  <span className="text-primary">ZAT.</span>SOURCING
                </div>
                <p className="text-xs uppercase tracking-[0.24em] text-brand-offwhite/72">
                  {localize(siteCopy.slogan, language)}
                </p>
              </div>
            </a>
            <p className="max-w-xl text-sm leading-7 text-brand-offwhite/82">
              {localize(siteCopy.contactBody, language)}
            </p>
            <ContactButtons language={language} />
          </div>

          <div className="grid gap-4 text-sm">
            <div className="rounded-[1.5rem] border border-brand-gold/35 bg-[rgba(255,255,255,0.04)] p-6">
              <div className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-primary">
                Official contact
              </div>
              <div className="space-y-2 text-brand-offwhite/82">
                <p>{contact.whatsappDisplay}</p>
                <p>{contact.email}</p>
                <p>{contact.location[language]}</p>
              </div>
            </div>
            <div className="rounded-[1.5rem] border border-brand-gold/35 bg-[rgba(255,255,255,0.04)] p-6">
              <div className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-primary">
                Channels
              </div>
              <div className="flex flex-wrap gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    className={buttonVariants({
                      variant: "outline",
                      size: "sm",
                      className:
                        "border-brand-gold/55 bg-transparent text-brand-offwhite hover:bg-brand-gold/12 hover:text-brand-offwhite",
                    })}
                  >
                    {social.label[language]}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
          <Separator className="mb-6 bg-brand-gold" />
          <p className="text-xs text-brand-offwhite/72">
            ZAT.SOURCING — public showcase with no public pricing or admin area in
            V1.
          </p>
        </div>
      </footer>
    </div>
  )
}
