import { type ReactNode } from "react"

import { buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { contact, siteCopy, socialLinks, type Language } from "../site-data"
import { LanguageSwitcher } from "./language-switcher"
import { ContactButtons } from "./contact-buttons"

export type SiteShellProps = {
  language: Language
  onLanguageChange: (language: Language) => void
  homeHref: string
  contactHref: string
  children: ReactNode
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
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <a href={homeHref} className="flex items-center gap-3">
            <img
              src="/assets/monogram-zat.svg"
              alt="ZAT.SOURCING"
              className="h-9 w-7 shrink-0 object-contain"
            />
            <div className="leading-tight">
              <div className="text-base font-semibold tracking-[0.2em] text-primary">
                {siteCopy.brandName.en}
              </div>
              <div className="text-sm font-medium text-muted-foreground">
                {siteCopy.tagline.en}
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-2 md:flex">
            <a
              href={homeHref}
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              Home
            </a>
            <a
              href={`${homeHref}#about`}
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              About
            </a>
            <a
              href={`${homeHref}#catalog`}
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              Catalog
            </a>
            <a
              href={`${homeHref}#services`}
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              Services
            </a>
            <a
              href={`${homeHref}#process`}
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              Our Process
            </a>
            <a
              href={contactHref}
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher
              language={language}
              onLanguageChange={onLanguageChange}
            />
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="border-t border-border/60 bg-muted/40">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/monogram-zat.svg"
                alt="ZAT.SOURCING"
                className="h-11 w-9 object-contain"
              />
              <div>
                <div className="text-base font-semibold tracking-[0.18em] text-primary">
                  {siteCopy.brandName.en}
                </div>
                <p className="text-sm font-medium text-muted-foreground">
                  {siteCopy.slogan.en}
                </p>
              </div>
            </div>
            <p className="max-w-xl text-sm leading-7 text-muted-foreground">
              {siteCopy.contactBody.en}
            </p>
            <div className="flex flex-wrap gap-3">
              <ContactButtons language={language} />
            </div>
          </div>

          <div className="grid gap-4 text-sm">
            <div className="rounded-3xl border border-border bg-background p-6">
              <div className="mb-3 font-medium">Official contact</div>
              <div className="space-y-2 text-muted-foreground">
                <p>{contact.whatsappDisplay}</p>
                <p>{contact.email}</p>
                <p>{contact.location.en}</p>
              </div>
            </div>
            <div className="rounded-3xl border border-border bg-background p-6">
              <div className="mb-3 font-medium">Channels</div>
              <div className="flex flex-wrap gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    className={buttonVariants({
                      variant: "outline",
                      size: "sm",
                    })}
                  >
                    {social.label.en}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
          <Separator className="mb-6" />
          <p className="text-xs text-muted-foreground">
            ZAT.SOURCING — public showcase with no public pricing or admin area
            in V1.
          </p>
        </div>
      </footer>
    </div>
  )
}
