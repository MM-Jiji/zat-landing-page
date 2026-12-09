import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  getFeaturedProducts,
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
  const featuredProducts = getFeaturedProducts()

  return (
    <div className="space-y-20 pb-20">
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
        <div className="flex flex-col justify-center gap-6">
          <Badge variant="secondary" className="w-fit px-4 py-1 text-xs uppercase tracking-[0.28em]">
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
              href={`#contact-${language}`}
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              {localize(siteCopy.heroSecondaryCta, language)}
            </a>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ["01", language === "fr" ? "Bridge Turquie-Afrique" : language === "tr" ? "Türkiye-Afrika köprüsü" : "Turkey-Africa bridge"],
              ["02", language === "fr" ? "Zéro prix public" : language === "tr" ? "Açık fiyat yok" : "No public pricing"],
              ["03", language === "fr" ? "WhatsApp + email" : language === "tr" ? "WhatsApp + e-posta" : "WhatsApp + email"],
            ].map(([number, label]) => (
              <Card key={number} className="border-border/70 bg-muted/30">
                <CardContent className="p-4">
                  <div className="text-xs font-medium tracking-[0.2em] text-primary">{number}</div>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 -z-10 rounded-[2rem] bg-[radial-gradient(circle_at_top_left,_rgba(24,66,46,0.16),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(184,151,88,0.16),_transparent_42%)]" />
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
                  <div className="text-sm font-medium">{localize(siteCopy.brandName, language)}</div>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {localize(siteCopy.slogan, language)}
                  </p>
                </div>
                <div className="rounded-2xl border border-border/60 bg-muted/40 p-4">
                  <div className="text-sm font-medium">{localize(siteCopy.tagline, language)}</div>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {language === "fr"
                      ? "Le site présente les deux verticales commerciales et les mène vers une prise de contact qualifiée."
                      : language === "tr"
                        ? "Site, iki ticari dikeyi sunar ve nitelikli iletişime yönlendirir."
                        : "The site presents both commercial verticals and routes visitors toward qualified contact."}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 border-b border-border/60 pb-5">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-primary">
              {localize(siteCopy.catalogHeadline, language)}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              {language === "fr"
                ? "Choisissez une verticale pour commencer"
                : language === "tr"
                  ? "Başlamak için bir dikey seçin"
                  : "Choose a vertical to start"}
            </h2>
          </div>
          <a href={pathForState({ kind: "catalog", language })} className={cn(buttonVariants({ variant: "outline" }))}>
            {language === "fr" ? "Voir le catalogue" : language === "tr" ? "Kataloğu gör" : "View catalog"}
          </a>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {verticals.map((vertical) => (
            <Card key={vertical.slug} className="group overflow-hidden border-border/70 transition-transform duration-200 hover:-translate-y-1">
              <CardHeader className="space-y-4 p-0">
                <div className="overflow-hidden bg-muted/30">
                  <img
                    src={vertical.image}
                    alt={localize(vertical.label, language)}
                    className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="space-y-3 px-6 pt-1">
                  <Badge variant="outline" className="w-fit">
                    {localize(vertical.label, language)}
                  </Badge>
                  <CardTitle className="text-2xl">{localize(vertical.label, language)}</CardTitle>
                  <CardDescription className="text-base leading-7">
                    {localize(vertical.summary, language)}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="px-6 pb-6 pt-4">
                <a
                  href={pathForState({ kind: "catalog", language, verticalSlug: vertical.slug })}
                  className={buttonVariants({ size: "lg" })}
                >
                  {language === "fr" ? "Explorer" : language === "tr" ? "İncele" : "Explore"}
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-primary">
              {localize(siteCopy.processHeadline, language)}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              {language === "fr"
                ? "Une chaîne claire du choix produit à la coordination export"
                : language === "tr"
                  ? "Ürün seçiminden ihracat koordinasyonuna net akış"
                  : "A clear chain from product choice to export coordination"}
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              {language === "fr"
                ? "Chaque étape est pensée pour réduire le bruit et garder le contact direct avec l'équipe."
                : language === "tr"
                  ? "Her adım, gürültüyü azaltmak ve ekip ile doğrudan iletişimi korumak için tasarlanmıştır."
                  : "Each step is designed to reduce noise and keep the contact path direct."}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {processSteps.map((step) => (
              <Card key={step.step} className="border-border/70">
                <CardHeader>
                  <div className="text-xs font-semibold uppercase tracking-[0.26em] text-primary">
                    {String(step.step).padStart(2, "0")}
                  </div>
                  <CardTitle className="text-lg">{localize(step.title, language)}</CardTitle>
                  <CardDescription className="leading-7">{localize(step.body, language)}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 border-b border-border/60 pb-5">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-primary">
              {localize(siteCopy.servicesHeadline, language)}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              {language === "fr"
                ? "Les piliers qui structurent l'offre ZAT.SOURCING"
                : language === "tr"
                  ? "ZAT.SOURCING teklifini şekillendiren sütunlar"
                  : "The pillars that shape the ZAT.SOURCING offer"}
            </h2>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {servicePillars.map((pillar) => (
            <Card key={localize(pillar.title, language)} className="border-border/70">
              <CardHeader>
                <CardTitle className="text-lg">{localize(pillar.title, language)}</CardTitle>
                <CardDescription className="leading-7">{localize(pillar.body, language)}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Separator className="mb-10" />
        <div id={`contact-${language}`} className="grid gap-8 rounded-[2rem] border border-border/70 bg-muted/30 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-primary">{localize(siteCopy.contactHeadline, language)}</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">{localize(siteCopy.tagline, language)}</h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">{localize(siteCopy.contactBody, language)}</p>
          </div>
          <ContactButtons language={language} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 border-b border-border/60 pb-5">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-primary">
              {language === "fr" ? "Produits vedettes" : language === "tr" ? "Öne çıkan ürünler" : "Featured products"}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              {language === "fr"
                ? "Quelques points d'entrée rapides vers le catalogue"
                : language === "tr"
                  ? "Kataloğa hızlı giriş noktaları"
                  : "Quick entry points into the catalog"}
            </h2>
          </div>
          <a href={pathForState({ kind: "catalog", language })} className={buttonVariants({ variant: "outline" })}>
            {language === "fr" ? "Tout voir" : language === "tr" ? "Tümünü gör" : "See all"}
          </a>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {featuredProducts.map((product) => (
            <Card key={product.slug} className="overflow-hidden border-border/70">
              <div className="aspect-[4/3] overflow-hidden bg-muted/30">
                <img src={product.image} alt={localize(product.title, language)} className="h-full w-full object-cover" />
              </div>
              <CardHeader>
                <Badge variant="secondary" className="w-fit">
                  {localize(verticals.find((vertical) => vertical.slug === product.verticalSlug)!.label, language)}
                </Badge>
                <CardTitle>{localize(product.title, language)}</CardTitle>
                <CardDescription className="leading-7">{localize(product.excerpt, language)}</CardDescription>
              </CardHeader>
              <CardContent>
                <a
                  href={pathForState({
                    kind: "product",
                    language,
                    verticalSlug: product.verticalSlug,
                    categorySlug: product.categorySlug,
                    collectionSlug: product.collectionSlug,
                    productSlug: product.slug,
                  })}
                  className={buttonVariants({ variant: "outline" })}
                >
                  {language === "fr" ? "Voir le produit" : language === "tr" ? "Ürünü gör" : "View product"}
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
