import { buttonVariants } from "@/components/ui/button"
import {
  localize,
  processSteps,
  servicePillars,
  siteCopy,
  text,
  verticals,
  type Language,
  type LocalizedText,
  type VerticalSlug,
} from "@/shared/site-data"
import { ContactButtons } from "@/shared/layout/contact-buttons"
import { pathForState } from "@/shared/navigation"

type HomePageFeatureProps = {
  language: Language
}

type CatalogPreviewCopy = {
  label: LocalizedText
  summary: LocalizedText
  image: string
}

const catalogSectionCopy = {
  eyebrow: text(
    "TWO COMMERCIAL VERTICALS",
    "DEUX VERTICALES COMMERCIALES",
    "İKİ TİCARİ DİKEY"
  ),
  title: text(
    "A preview of the ZAT.SOURCING catalog",
    "Aperçu du catalogue ZAT.SOURCING",
    "ZAT.SOURCING kataloğuna bir önizleme"
  ),
  body: text(
    "The site presents both commercial verticals and routes visitors toward qualified contact.",
    "Le site présente les deux verticales commerciales et oriente les visiteurs vers un contact qualifié.",
    "Site, her iki ticari dikeyi de sunar ve ziyaretçileri nitelikli iletişime yönlendirir."
  ),
  seeMore: text("See more", "Voir plus", "Daha fazlası"),
}

const catalogPreviewCopy: Record<VerticalSlug, CatalogPreviewCopy> = {
  construction: {
    label: text(
      "Building & Interior Materials",
      "Building & Interior Materials",
      "İnşaat ve İç Mekan Malzemeleri"
    ),
    summary: text(
      "Tiles, doors, bathroom fixtures, mirrors, aluminium systems, and architectural finishes.",
      "Tiles, doors, bathroom fixtures, mirrors, aluminium systems, and architectural finishes.",
      "Fayanslar, kapılar, banyo armatürleri, aynalar, alüminyum sistemler ve mimari kaplamalar."
    ),
    image: "/assets/img3.webp",
  },
  vehicles: {
    label: text("Vehicles", "Vehicles", "Araçlar"),
    summary: text(
      "Passenger cars, SUVs, vans, pickups, and commercial vehicles sourced from the Turkish market.",
      "Passenger cars, SUVs, vans, pickups, and commercial vehicles sourced from the Turkish market.",
      "Türkiye pazarından temin edilen binek otomobiller, SUV'lar, van'ler, pickup'lar ve ticari araçlar."
    ),
    image: "/assets/img4.webp",
  },
}

export function HomePageFeature({ language }: HomePageFeatureProps) {
  return (
    <div className="bg-background text-foreground">
      <section
        id="home"
        className="scroll-mt-28 border-b-[3px] border-brand-gold text-[#f4f4f2]"
      >
        <div className="relative isolate overflow-hidden bg-brand-forest">
          <img
            src="/assets/hero.webp"
            alt=""
            width="872"
            height="873"
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          {/* <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgba(8,22,18,0.92)_0%,rgba(18,53,44,0.78)_42%,rgba(18,53,44,0.62)_100%)]" /> */}
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(196,162,101,0.22),transparent_36%),radial-gradient(circle_at_right_center,rgba(244,244,242,0.08),transparent_32%)]" />
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:min-h-176 lg:px-8 lg:py-24 xl:min-h-192">
            <div className="flex max-w-3xl flex-col justify-end gap-6 rounded-[2rem] border border-brand-gold/30 bg-[rgba(18,53,44,0.56)] p-6 shadow-[0_24px_70px_-40px_rgba(0,0,0,0.7)] backdrop-blur-[2px] sm:p-8 lg:mt-auto lg:max-w-2xl lg:p-10">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-primary">
                  {localize(siteCopy.heroEyebrow, language)}
                </p>
                <h1 className="max-w-3xl font-heading text-5xl leading-[0.98] tracking-[-0.04em] text-balance sm:text-6xl lg:text-7xl">
                  {localize(siteCopy.heroHeadline, language)}
                </h1>
                <p className="max-w-2xl text-base leading-8 text-[#f4f4f2]/82 sm:text-lg">
                  {localize(siteCopy.heroBody, language)}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={pathForState({ kind: "catalog", language })}
                  className={buttonVariants({
                    size: "lg",
                    className:
                      "bg-brand-gold text-primary-foreground shadow-[0_18px_35px_-24px_rgba(196,162,101,0.9)] hover:bg-[#d1b27a]",
                  })}
                >
                  {localize(siteCopy.heroPrimaryCta, language)}
                </a>
                <a
                  href="#contact"
                  className={buttonVariants({
                    variant: "outline",
                    size: "lg",
                    className:
                      "border-brand-gold/60 bg-transparent text-[#f4f4f2] hover:bg-brand-gold/10 hover:text-[#f4f4f2]",
                  })}
                >
                  {localize(siteCopy.heroSecondaryCta, language)}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="scroll-mt-28 border-b border-brand-gold/35 bg-background"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_0.92fr] lg:px-8 lg:py-24">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-primary">
              {localize(siteCopy.slogan, language)}
            </p>
            <h2 className="max-w-3xl font-heading text-4xl leading-tight tracking-[-0.03em] text-foreground text-balance sm:text-5xl">
              {localize(siteCopy.bridgeHeadline, language)}
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-foreground/78">
              {localize(siteCopy.bridgeBody, language)}
            </p>
            <div className="rounded-[1.5rem] border border-brand-gold/35 bg-brand-forest p-6 text-[#f4f4f2] shadow-[0_16px_42px_-30px_rgba(18,53,44,0.65)]">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">
                {localize(siteCopy.tagline, language)}
              </p>
              <p className="mt-4 text-sm leading-7 text-[#f4f4f2]/82">
                {localize(siteCopy.showcaseBody, language)}
              </p>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="flex items-center justify-center rounded-[1.5rem] border border-brand-gold/35 bg-[#ffffff] p-6 shadow-[0_16px_42px_-30px_rgba(18,53,44,0.45)]">
              <img
                src="/assets/logo-zat.webp"
                alt="ZAT.SOURCING"
                width="1774"
                height="887"
                loading="lazy"
                decoding="async"
                className="h-auto w-full max-w-md object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        id="catalog"
        className="scroll-mt-28 border-b border-brand-gold/35 bg-background"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 border-b-[3px] border-brand-gold pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-primary">
                {localize(catalogSectionCopy.eyebrow, language)}
              </p>
              <h2 className="font-heading text-4xl leading-tight tracking-[-0.03em] text-foreground text-balance sm:text-5xl">
                {localize(catalogSectionCopy.title, language)}
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-foreground/72">
              {localize(catalogSectionCopy.body, language)}
            </p>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {verticals.map((vertical, index) => {
              const card = catalogPreviewCopy[vertical.slug]

              return (
                <article
                  key={vertical.slug}
                  className="overflow-hidden border border-brand-gold/40 bg-card shadow-[0_14px_40px_-28px_rgba(18,53,44,0.5)]"
                >
                  <img
                    src={card.image}
                    alt={localize(card.label, language)}
                    loading="lazy"
                    fetchPriority="low"
                    decoding="async"
                    className="aspect-4/3 w-full object-cover"
                  />
                  <div className="grid gap-5 p-6 sm:p-7">
                    <div className="space-y-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="font-heading text-2xl leading-tight tracking-[-0.03em] text-foreground">
                        {localize(card.label, language)}
                      </h3>
                      <p className="text-sm leading-7 text-foreground/75">
                        {localize(card.summary, language)}
                      </p>
                    </div>
                    <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-brand-gold/25 pt-4">
                      <a
                        href={pathForState({
                          kind: "catalog",
                          language,
                          verticalSlug: vertical.slug,
                        })}
                        className={buttonVariants({
                          size: "sm",
                          className:
                            "bg-brand-forest text-[#f4f4f2] hover:bg-[#21483f]",
                        })}
                      >
                        {localize(catalogSectionCopy.seeMore, language)}
                      </a>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-foreground/60">
                        Public pricing hidden
                      </p>
                    </footer>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section
        id="services"
        className="scroll-mt-28 border-b border-brand-gold/35 bg-background"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-24">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-primary">
              {localize(siteCopy.servicesHeadline, language)}
            </p>
            <h2 className="max-w-2xl font-heading text-4xl leading-tight tracking-[-0.03em] text-foreground text-balance sm:text-5xl">
              {localize(siteCopy.servicesSectionTitle, language)}
            </h2>
            <p className="max-w-xl text-lg leading-8 text-foreground/78">
              {localize(siteCopy.processBody, language)}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {servicePillars.map((pillar, index) => (
              <article
                key={localize(pillar.title, language)}
                className="rounded-[1.5rem] border border-brand-gold/35 bg-card p-5 shadow-[0_12px_30px_-22px_rgba(18,53,44,0.55)]"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-heading text-xl leading-tight tracking-[-0.02em] text-foreground">
                  {localize(pillar.title, language)}
                </h3>
                <p className="mt-3 text-sm leading-7 text-foreground/75">
                  {localize(pillar.body, language)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="process"
        className="scroll-mt-28 border-b border-brand-gold/35 bg-brand-forest text-[#f4f4f2]"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[0.78fr_1.22fr] lg:px-8 lg:py-24">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-primary">
              {localize(siteCopy.processHeadline, language)}
            </p>
            <h2 className="max-w-2xl font-heading text-4xl leading-tight tracking-[-0.03em] text-balance sm:text-5xl">
              {localize(siteCopy.processSectionTitle, language)}
            </h2>
            <p className="max-w-xl text-lg leading-8 text-[#f4f4f2]/82">
              {localize(siteCopy.processBody, language)}
            </p>
          </div>

          <ol className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {processSteps.map((step) => (
              <li
                key={step.step}
                className="flex h-full flex-col rounded-[1.25rem] border border-brand-gold/35 bg-[rgba(255,255,255,0.04)] p-6 shadow-[0_16px_42px_-34px_rgba(0,0,0,0.55)]"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-brand-gold bg-brand-gold text-sm font-semibold text-foreground">
                    {String(step.step).padStart(2, "0")}
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">
                    Step {String(step.step).padStart(2, "0")}
                  </p>
                </div>
                <h3 className="mt-4 font-heading text-xl leading-tight text-[#f4f4f2]">
                  {localize(step.title, language)}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#f4f4f2]/80">
                  {localize(step.body, language)}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-28 bg-background"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-8 rounded-[2rem] border-[3px] border-brand-gold bg-brand-forest p-6 text-[#f4f4f2] shadow-[0_30px_80px_-40px_rgba(18,53,44,0.7)] lg:grid-cols-[1fr_auto] lg:items-center lg:p-8">
            <div className="max-w-2xl space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-primary">
                {localize(siteCopy.contactHeadline, language)}
              </p>
              <h2 className="font-heading text-4xl leading-tight tracking-[-0.03em] text-balance sm:text-5xl">
                {localize(siteCopy.tagline, language)}
              </h2>
              <p className="max-w-2xl text-lg leading-8 text-[#f4f4f2]/82">
                {localize(siteCopy.contactBody, language)}
              </p>
            </div>
            <ContactButtons language={language} className="lg:justify-end" />
          </div>
        </div>
      </section>
    </div>
  )
}
