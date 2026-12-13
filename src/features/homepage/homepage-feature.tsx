import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { buttonVariants } from "@/components/ui/button"
import {
  localize,
  processSteps,
  servicePillars,
  siteCopy,
  type Language,
  verticals,
} from "@/shared/site-data"
import { ContactButtons } from "@/shared/layout/contact-buttons"
import { pathForState } from "@/shared/navigation"

type HomePageFeatureProps = {
  language: Language
}

export function HomePageFeature({ language }: HomePageFeatureProps) {
  return (
    <div className="space-y-20 pb-20">
      <section
        id="home"
        className="scroll-mt-24 border-b border-border/60 bg-muted/40 bg-[radial-gradient(circle_at_top_left,rgba(24,66,46,0.10),transparent_50%),radial-gradient(circle_at_bottom_right,rgba(184,151,88,0.10),transparent_45%)]"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:py-28">
          <div className="flex flex-col justify-center gap-6">
            <Badge
              variant="secondary"
              className="w-fit px-4 py-1 text-xs tracking-[0.28em] uppercase"
            >
              {localize(siteCopy.heroEyebrow, language)}
            </Badge>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                {localize(siteCopy.heroHeadline, language)}
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
                {localize(siteCopy.heroBody, language)}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={pathForState({ kind: "catalog", language })}
                className={buttonVariants({ size: "lg" })}
              >
                {localize(siteCopy.heroPrimaryCta, language)}
              </a>
              <a
                href="#contact"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                {localize(siteCopy.heroSecondaryCta, language)}
              </a>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {siteCopy.heroStats.map((stat, index) => (
                <Card key={index} className="border-border/70 bg-muted/30">
                  <CardContent className="p-4">
                    <div className="text-xs font-medium tracking-[0.2em] text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {localize(stat, language)}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-[2rem] bg-[radial-gradient(circle_at_top_left,rgba(24,66,46,0.16),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(184,151,88,0.16),transparent_42%)]" />
            <Card className="overflow-hidden rounded-[2rem] border-border/70 bg-background/90 shadow-[0_30px_80px_-30px_rgba(24,66,46,0.28)]">
              <CardContent className="space-y-6 p-6 sm:p-8">
                <div className="overflow-hidden rounded-[1.5rem] border border-border/60 bg-muted/30">
                  <img
                    src="/assets/catalog/hero-showcase.svg"
                    alt="ZAT.SOURCING showcase"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-border/60 bg-muted/40 p-4">
                    <div className="text-sm font-medium">
                      {localize(siteCopy.brandName, language)}
                    </div>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {localize(siteCopy.slogan, language)}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-border/60 bg-muted/40 p-4">
                    <div className="text-sm font-medium">
                      {localize(siteCopy.tagline, language)}
                    </div>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {localize(siteCopy.showcaseBody, language)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-3xl space-y-4">
          <p className="text-sm tracking-[0.28em] text-primary uppercase">
            {localize(siteCopy.slogan, language)}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {localize(siteCopy.bridgeHeadline, language)}
          </h2>
          <p className="text-lg leading-8 text-muted-foreground">
            {localize(siteCopy.bridgeBody, language)}
          </p>
        </div>
      </section>

      <section
        id="catalog"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="flex items-end justify-between gap-4 border-b border-border/60 pb-5">
          <div>
            <p className="text-sm tracking-[0.28em] text-primary uppercase">
              {localize(siteCopy.catalogHeadline, language)}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              {localize(siteCopy.catalogSectionTitle, language)}
            </h2>
          </div>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {verticals.map((vertical) => (
            <Card
              key={vertical.slug}
              className="overflow-hidden border-border/70"
            >
              <div className="aspect-[16/9] overflow-hidden bg-muted/30">
                <img
                  src={vertical.image}
                  alt={localize(vertical.label, language)}
                  className="h-full w-full object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-lg">
                  {localize(vertical.label, language)}
                </CardTitle>
                <CardDescription className="leading-7">
                  {localize(vertical.summary, language)}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a
                  href={pathForState({
                    kind: "catalog",
                    language,
                    verticalSlug: vertical.slug,
                  })}
                  className={buttonVariants({ variant: "outline" })}
                >
                  {localize(siteCopy.catalogSeeMoreCta, language)}
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section
        id="services"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="flex items-end justify-between gap-4 border-b border-border/60 pb-5">
          <div>
            <p className="text-sm tracking-[0.28em] text-primary uppercase">
              {localize(siteCopy.servicesHeadline, language)}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              {localize(siteCopy.servicesSectionTitle, language)}
            </h2>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {servicePillars.map((pillar) => (
            <Card
              key={localize(pillar.title, language)}
              className="border-border/70"
            >
              <CardHeader>
                <CardTitle className="text-lg">
                  {localize(pillar.title, language)}
                </CardTitle>
                <CardDescription className="leading-7">
                  {localize(pillar.body, language)}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section
        id="process"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="text-sm tracking-[0.28em] text-primary uppercase">
              {localize(siteCopy.processHeadline, language)}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              {localize(siteCopy.processSectionTitle, language)}
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              {localize(siteCopy.processBody, language)}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {processSteps.map((step) => (
              <Card key={step.step} className="border-border/70">
                <CardHeader>
                  <div className="text-xs font-semibold tracking-[0.26em] text-primary uppercase">
                    {String(step.step).padStart(2, "0")}
                  </div>
                  <CardTitle className="text-lg">
                    {localize(step.title, language)}
                  </CardTitle>
                  <CardDescription className="leading-7">
                    {localize(step.body, language)}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8"
      >
        <Separator className="mb-10" />
        <div className="grid gap-8 rounded-[2rem] border border-border/70 bg-muted/30 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm tracking-[0.28em] text-primary uppercase">
              {localize(siteCopy.contactHeadline, language)}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              {localize(siteCopy.tagline, language)}
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              {localize(siteCopy.contactBody, language)}
            </p>
          </div>
          <ContactButtons language={language} />
        </div>
      </section>
    </div>
  )
}
