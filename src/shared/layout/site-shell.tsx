import {
  type ComponentType,
  type MouseEvent,
  type MouseEventHandler,
  type ReactNode,
  useState,
} from "react"

import { ArrowLeft, Mail, MapPin, Menu, Phone, X } from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent } from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { getT } from "@/i18n"
import { LanguageSwitcher } from "./language-switcher"
import { ThemeToggle } from "./theme-toggle"

export type ShellLinkProps = {
  to: string
  className?: string
  onClick?: MouseEventHandler<HTMLAnchorElement>
  children?: ReactNode
}

export type ShellLinkComponent = ComponentType<ShellLinkProps>

function DefaultShellLink({ to, ...props }: ShellLinkProps) {
  return <a href={to} {...props} />
}

export type SiteShellProps = {
  homeHref: string
  contactHref: string
  chrome?: "full" | "back"
  showFooter?: boolean
  linkComponent?: ShellLinkComponent
  canGoBack?: boolean
  onNavigateBack?: () => void
  children: ReactNode
}

const primaryNavLinks = [
  "home",
  "about",
  "catalog",
  "services",
  "process",
] as const

function navLinkHref(link: (typeof primaryNavLinks)[number], homeHref: string) {
  return link === "home" ? homeHref : `${homeHref}#${link}`
}

const footerContactDetails = [
  { icon: MapPin, labelKey: "footer.address" },
  { icon: Mail, labelKey: "footer.email" },
  { icon: Phone, labelKey: "footer.phone" },
] as const

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  )
}

const footerSocialLinks = [
  {
    labelKey: "footer.instagram",
    href: "https://www.instagram.com/zat.sourcing.turquie?avpt=MWZuM3VybGduaDV6Mw%3D%3D&utm_source=qr",
    icon: InstagramIcon,
  },
  {
    labelKey: "footer.tiktok",
    href: "https://www.tiktok.com/@zat.sourcing?_r=1&_t=ZS-9BhRi4YXfxE",
    icon: TikTokIcon,
  },
] as const

type MobileNavigationProps = {
  homeHref: string
  contactHref: string
  linkComponent: ShellLinkComponent
}

function MobileNavigation({
  homeHref,
  contactHref,
  linkComponent: LinkComponent,
}: MobileNavigationProps) {
  const t = getT()
  const [open, setOpen] = useState(false)

  const closeSheet = () => setOpen(false)

  return (
    <div className="flex items-center gap-2 xl:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="border-brand-gold/55 bg-background text-foreground shadow-sm hover:bg-brand-gold/10"
          aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
          aria-expanded={open}
          aria-controls="primary-navigation-sheet"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </Button>

        <SheetContent
          side="top"
          id="primary-navigation-sheet"
          aria-label={t("nav.sheetLabel")}
          className="rounded-none border-x-0 border-t-0 border-brand-gold px-4 pt-4 pb-6 sm:px-6"
        >
          <div className="mx-auto max-w-7xl">
            <div className="flex items-start justify-between gap-4 border-b-[3px] border-brand-gold pb-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold tracking-[0.32em] text-primary uppercase">
                  {t("nav.sheetTitle")}
                </p>
              </div>
              <SheetClose
                className={buttonVariants({
                  variant: "outline",
                  size: "icon",
                  className:
                    "border-brand-gold/55 bg-background text-foreground hover:bg-brand-gold/10",
                })}
                aria-label={t("nav.closeMenu")}
              >
                <X className="size-4" />
              </SheetClose>
            </div>

            <nav
              aria-label={t("nav.mobilePrimary")}
              className="mt-5 grid gap-2 sm:grid-cols-2"
            >
              {primaryNavLinks.map((link) => (
                <LinkComponent
                  key={link}
                  to={navLinkHref(link, homeHref)}
                  className={buttonVariants({
                    variant: "ghost",
                    size: "lg",
                    className:
                      "justify-center rounded-[1.1rem] border border-brand-gold/20 bg-[rgba(18,53,44,0.04)] px-4 text-center text-sm tracking-[0.18em] text-foreground uppercase hover:bg-brand-gold/12 hover:text-foreground",
                  })}
                  onClick={closeSheet}
                >
                  {t(`nav.${link}`)}
                </LinkComponent>
              ))}
              <LinkComponent
                to={contactHref}
                className={buttonVariants({
                  variant: "default",
                  size: "lg",
                  className:
                    "justify-center rounded-[1.1rem] bg-brand-forest px-4 text-center text-sm tracking-[0.18em] text-[#f4f4f2] uppercase hover:bg-[#21483f]",
                })}
                onClick={closeSheet}
              >
                {t("nav.contact")}
              </LinkComponent>
              <div className="flex items-center justify-center gap-2 sm:col-span-2">
                <LanguageSwitcher />
                <ThemeToggle />
              </div>
            </nav>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}

type BackButtonProps = {
  homeHref: string
  label: string
  linkComponent: ShellLinkComponent
  canGoBack?: boolean
  onNavigateBack?: () => void
}

function BackButton({
  homeHref,
  label,
  linkComponent: LinkComponent,
  canGoBack,
  onNavigateBack,
}: BackButtonProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (canGoBack && onNavigateBack) {
      event.preventDefault()
      onNavigateBack()
    }
  }

  return (
    <LinkComponent
      to={homeHref}
      onClick={handleClick}
      className={buttonVariants({
        variant: "outline",
        size: "sm",
        className:
          "rounded-full border-brand-gold/55 bg-background px-4 text-xs tracking-[0.18em] text-foreground uppercase hover:bg-brand-gold/10",
      })}
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      {label}
    </LinkComponent>
  )
}

export function SiteShell({
  homeHref,
  contactHref,
  chrome = "full",
  showFooter = true,
  linkComponent,
  canGoBack,
  onNavigateBack,
  children,
}: SiteShellProps) {
  const t = getT()
  const LinkComponent = linkComponent ?? DefaultShellLink
  const currentYear: number = new Date().getFullYear()
  return (
    <div className="min-h-svh bg-background text-foreground">
      <LinkComponent
        to="#content"
        className="sr-only rounded-full bg-brand-forest px-4 py-2 text-brand-offwhite focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
      >
        {t("common.skipToContent")}
      </LinkComponent>

      <header className="sticky top-0 z-40 border-b-[3px] border-brand-gold bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          {chrome === "back" ? (
            <BackButton
              homeHref={homeHref}
              label={t("common.back")}
              linkComponent={LinkComponent}
              canGoBack={canGoBack}
              onNavigateBack={onNavigateBack}
            />
          ) : (
            <>
              <LinkComponent to={homeHref} className="flex items-center gap-3">
                <img
                  src="/assets/monogram-zat.svg"
                  alt="ZAT.SOURCING"
                  className="h-10 w-8 shrink-0 object-contain"
                />
                <div className="leading-tight">
                  <div className="font-heading text-lg tracking-[0.18em] text-foreground">
                    ZAT<span className="text-primary">.</span>SOURCING
                  </div>
                  <div className="text-xs tracking-[0.24em] text-foreground/70 uppercase">
                    {t("home.slogan")}
                  </div>
                </div>
              </LinkComponent>

              <nav
                aria-label={t("nav.primary")}
                className="hidden items-center gap-2 xl:flex"
              >
                {primaryNavLinks.map((link) => (
                  <LinkComponent
                    key={link}
                    to={navLinkHref(link, homeHref)}
                    className={buttonVariants({
                      variant: "ghost",
                      size: "sm",
                      className:
                        "rounded-full px-3 text-xs tracking-[0.18em] text-foreground uppercase hover:bg-brand-gold/12 hover:text-foreground",
                    })}
                  >
                    {t(`nav.${link}`)}
                  </LinkComponent>
                ))}
                <LinkComponent
                  to={contactHref}
                  className={buttonVariants({
                    variant: "ghost",
                    size: "sm",
                    className:
                      "rounded-full px-3 text-xs tracking-[0.18em] text-foreground uppercase hover:bg-brand-gold/12 hover:text-foreground",
                  })}
                >
                  {t("nav.contact")}
                </LinkComponent>
              </nav>

              <div className="hidden items-center gap-2 xl:flex">
                <LanguageSwitcher />
                <ThemeToggle />
              </div>

              <MobileNavigation
                contactHref={contactHref}
                homeHref={homeHref}
                linkComponent={LinkComponent}
              />
            </>
          )}
        </div>
      </header>

      <main id="content">{children}</main>

      {showFooter ? (
        <footer className="border-t-[3px] border-brand-gold bg-brand-forest text-brand-offwhite">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
            <div className="space-y-4">
              <LinkComponent to={homeHref} className="flex items-center gap-3">
                <img
                  src="/assets/monogram-zat.svg"
                  alt="ZAT.SOURCING"
                  className="h-11 w-9 object-contain"
                />
                <div>
                  <div className="font-heading text-lg tracking-[0.18em] text-brand-offwhite">
                    ZAT<span className="text-primary">.</span>SOURCING
                  </div>
                  <p className="text-xs tracking-[0.24em] text-brand-offwhite/72 uppercase">
                    {t("home.slogan")}
                  </p>
                </div>
              </LinkComponent>

              <ul className="space-y-2 text-sm text-brand-offwhite/82">
                {footerContactDetails.map((detail) => (
                  <li
                    key={detail.labelKey}
                    className="flex items-start gap-2.5"
                  >
                    <detail.icon
                      className="mt-0.5 size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{t(detail.labelKey)}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-2">
                {footerSocialLinks.map((social) => (
                  <a
                    key={social.labelKey}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={t(social.labelKey)}
                    className="flex size-9 items-center justify-center rounded-full border border-brand-gold/55 text-brand-offwhite transition-colors hover:bg-brand-gold/12 hover:text-brand-offwhite focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
                  >
                    <social.icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>

            <div className="grid gap-8 text-sm sm:grid-cols-2">
              <nav aria-label={t("footer.quickLinksAria")}>
                <p className="mb-3 text-xs font-semibold tracking-[0.28em] text-primary uppercase">
                  {t("footer.quickLinks")}
                </p>
                <ul className="space-y-2">
                  {primaryNavLinks.map((link) => (
                    <li key={link}>
                      <LinkComponent
                        to={navLinkHref(link, homeHref)}
                        className="text-brand-offwhite/82 transition-colors hover:text-brand-offwhite focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
                      >
                        {t(`nav.${link}`)}
                      </LinkComponent>
                    </li>
                  ))}
                  <li>
                    <LinkComponent
                      to={contactHref}
                      className="text-brand-offwhite/82 transition-colors hover:text-brand-offwhite focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
                    >
                      {t("nav.contact")}
                    </LinkComponent>
                  </li>
                </ul>
              </nav>

              <nav aria-label={t("footer.companyAria")}>
                <p className="mb-3 text-xs font-semibold tracking-[0.28em] text-primary uppercase">
                  {t("footer.company")}
                </p>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="#"
                      className="text-brand-offwhite/82 transition-colors hover:text-brand-offwhite focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
                    >
                      {t("footer.privacyPolicy")}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-brand-offwhite/82 transition-colors hover:text-brand-offwhite focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
                    >
                      {t("footer.legalNotice")}
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
          <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
            <Separator className="mb-6 bg-brand-gold" />
            <p className="text-xs text-brand-offwhite/72">
              {t("footer.copyright", { year: currentYear })}
            </p>
          </div>
        </footer>
      ) : null}
    </div>
  )
}
