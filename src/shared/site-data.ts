export const languages = ["fr", "en", "tr"] as const

export type Language = (typeof languages)[number]
export type LocalizedText = Record<Language, string>

export type VerticalSlug = "construction" | "vehicles"
export type CategorySlug =
  | "tiles-ceramics"
  | "doors-collection"
  | "bathroom-sanitary"
  | "mirrors-collection"
  | "aluminium-systems"
  | "additional-architectural"
  | "passenger-cars"
  | "suv-crossovers"
  | "vans-pickups"
  | "commercial-vehicles"

export type CollectionSlug =
  | "tile-collections"
  | "tile-finishes-effects"
  | "interior-doors"
  | "iso-security-doors"
  | "wc-washbasins"
  | "faucets-shower-systems"
  | "mirrors"
  | "windows"
  | "doors-accessories"
  | "glass-accessories"
  | "other-building-materials"
  | "premium-sedans"
  | "premium-suv"
  | "utility-vans"
  | "fleet-vehicles"

export type ProductSlug =
  | "carrara-white-60x60"
  | "grey-cement-60x60"
  | "interior-door-1-01"
  | "wall-hung-wc-set"
  | "led-arch-mirror"
  | "aluminium-sliding-door"
  | "glass-guard-rail"
  | "toyota-land-cruiser-2021"
  | "hyundai-staria-2022"
  | "volkswagen-crafter-2020"
  | "toyota-corolla-cross-2023"

export type CatalogKind = VerticalSlug

export type Attribute = {
  label: LocalizedText
  value: LocalizedText
}

export type CatalogVertical = {
  slug: VerticalSlug
  label: LocalizedText
  summary: LocalizedText
  intro: LocalizedText
  image: string
}

export type CatalogCategory = {
  slug: CategorySlug
  verticalSlug: VerticalSlug
  label: LocalizedText
  summary: LocalizedText
}

export type CatalogCollection = {
  slug: CollectionSlug
  verticalSlug: VerticalSlug
  categorySlug: CategorySlug
  label: LocalizedText
  summary: LocalizedText
}

export type CatalogProduct = {
  slug: ProductSlug
  verticalSlug: VerticalSlug
  categorySlug: CategorySlug
  collectionSlug: CollectionSlug
  title: LocalizedText
  excerpt: LocalizedText
  description: LocalizedText
  status: LocalizedText
  image: string
  featured: boolean
  attributes: Attribute[]
}

export type SiteCopy = {
  brandName: LocalizedText
  slogan: LocalizedText
  tagline: LocalizedText
  heroEyebrow: LocalizedText
  heroHeadline: LocalizedText
  heroBody: LocalizedText
  heroPrimaryCta: LocalizedText
  heroSecondaryCta: LocalizedText
  heroStats: LocalizedText[]
  showcaseBody: LocalizedText
  bridgeHeadline: LocalizedText
  bridgeBody: LocalizedText
  contactHeadline: LocalizedText
  contactBody: LocalizedText
  processHeadline: LocalizedText
  processSectionTitle: LocalizedText
  processBody: LocalizedText
  servicesHeadline: LocalizedText
  servicesSectionTitle: LocalizedText
  catalogHeadline: LocalizedText
  catalogBody: LocalizedText
  catalogSectionTitle: LocalizedText
  catalogCta: LocalizedText
  exploreCta: LocalizedText
}

export type ProcessStep = {
  step: number
  title: LocalizedText
  body: LocalizedText
}

export type ServicePillar = {
  title: LocalizedText
  body: LocalizedText
}

export const contact = {
  whatsappNumber: "905431438876",
  whatsappDisplay: "+90 543 143 8876",
  email: "zatsourcing@mail.com",
  phone: "+90 543 143 8876",
  location: {
    fr: "Turquie",
    en: "Turkey",
    tr: "Türkiye",
  } satisfies LocalizedText,
}

export const siteCopy: SiteCopy = {
  brandName: text("ZAT.SOURCING", "ZAT.SOURCING", "ZAT.SOURCING"),
  slogan: text(
    "Turkey - Africa Business Bridge",
    "Turkey - Africa Business Bridge",
    "Turkey - Africa Business Bridge"
  ),
  tagline: text(
    "Your Trusted Sourcing & Export Partner",
    "Your Trusted Sourcing & Export Partner",
    "Your Trusted Sourcing & Export Partner"
  ),
  heroEyebrow: text(
    "Turkey · Africa · Europe",
    "Turkey · Africa · Europe",
    "Turkey · Africa · Europe"
  ),
  heroHeadline: text(
    "Modern sourcing from Turkey, built for serious buyers.",
    "Modern sourcing from Turkey, built for serious buyers.",
    "Türkiye'den modern tedarik, ciddi alıcılar için tasarlandı."
  ),
  heroBody: text(
    "Explore a curated catalog of construction materials and vehicles, then move directly into a qualified WhatsApp or email conversation.",
    "Explore a curated catalog of construction materials and vehicles, then move directly into a qualified WhatsApp or email conversation.",
    "İnşaat malzemeleri ve araçlardan oluşan seçilmiş bir kataloğu inceleyin, ardından doğrudan nitelikli WhatsApp veya e-posta görüşmesine geçin."
  ),
  heroPrimaryCta: text("Explore the catalog", "Explore the catalog", "Kataloğu keşfet"),
  heroSecondaryCta: text("Contact us", "Contact us", "Bize ulaşın"),
  heroStats: [
    text(
      "Bridge Turquie-Afrique",
      "Turkey-Africa bridge",
      "Türkiye-Afrika köprüsü"
    ),
    text("Zéro prix public", "No public pricing", "Açık fiyat yok"),
    text("WhatsApp + email", "WhatsApp + email", "WhatsApp + e-posta"),
  ],
  showcaseBody: text(
    "Le site présente les deux verticales commerciales et les mène vers une prise de contact qualifiée.",
    "The site presents both commercial verticals and routes visitors toward qualified contact.",
    "Site, iki ticari dikeyi sunar ve nitelikli iletişime yönlendirir."
  ),
  bridgeHeadline: text(
    "Un pont entre les marchés",
    "A bridge between markets",
    "Pazarlar arasında bir köprü"
  ),
  bridgeBody: text(
    "ZAT.SOURCING accompagne les entreprises à la recherche de produits et de connexions fiables avec des fournisseurs en Turquie et sur les marchés internationaux. Nous coordonnons le sourcing, la communication commerciale et les processus d'export selon les exigences de chaque client.",
    "ZAT.SOURCING supports businesses seeking products and reliable supplier connections in Turkey and across international markets. We coordinate sourcing, commercial communication and export processes according to each client's requirements.",
    "ZAT.SOURCING, Türkiye'de ve uluslararası pazarlarda ürün ve güvenilir tedarikçi bağlantıları arayan işletmeleri destekler. Tedarik, ticari iletişim ve ihracat süreçlerini her müşterinin gereksinimlerine göre koordine eder."
  ),
  contactHeadline: text(
    "Talk to ZAT.SOURCING",
    "Talk to ZAT.SOURCING",
    "ZAT.SOURCING ile konuşun"
  ),
  contactBody: text(
    "Use WhatsApp for the fastest reply, or email the team for a more formal request.",
    "Use WhatsApp for the fastest reply, or email the team for a more formal request.",
    "En hızlı yanıt için WhatsApp kullanın veya daha resmi bir talep için ekibe e-posta gönderin."
  ),
  processHeadline: text(
    "Export process in five steps",
    "Export process in five steps",
    "İhracat süreci beş adımda"
  ),
  processSectionTitle: text(
    "Une chaîne claire du choix produit à la coordination export",
    "A clear chain from product choice to export coordination",
    "Ürün seçiminden ihracat koordinasyonuna net akış"
  ),
  processBody: text(
    "Chaque étape est pensée pour réduire le bruit et garder le contact direct avec l'équipe.",
    "Each step is designed to reduce noise and keep the contact path direct.",
    "Her adım, gürültüyü azaltmak ve ekip ile doğrudan iletişimi korumak için tasarlanmıştır."
  ),
  servicesHeadline: text(
    "Six service pillars",
    "Six service pillars",
    "Altı hizmet sütunu"
  ),
  servicesSectionTitle: text(
    "Les piliers qui structurent l'offre ZAT.SOURCING",
    "The pillars that shape the ZAT.SOURCING offer",
    "ZAT.SOURCING teklifini şekillendiren sütunlar"
  ),
  catalogHeadline: text(
    "Catalog by vertical",
    "Catalog by vertical",
    "Dikeylere göre katalog"
  ),
  catalogBody: text(
    "Start with the business line, drill into categories and collections, and open a product detail page when something fits your project.",
    "Start with the business line, drill into categories and collections, and open a product detail page when something fits your project.",
    "İş hattından başlayın, kategorilere ve koleksiyonlara inin ve projenize uyan bir ürün için detay sayfasını açın."
  ),
  catalogSectionTitle: text(
    "Choisissez une verticale pour commencer",
    "Choose a vertical to start",
    "Başlamak için bir dikey seçin"
  ),
  catalogCta: text("Voir le catalogue", "View catalog", "Kataloğu gör"),
  exploreCta: text("Explorer", "Explore", "İncele"),
}

export const verticals: CatalogVertical[] = [
  {
    slug: "construction",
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
    intro: text(
      "A curated construction vertical with public pricing hidden and product inquiries routed to WhatsApp or email.",
      "A curated construction vertical with public pricing hidden and product inquiries routed to WhatsApp or email.",
      "Açık fiyatların gizli olduğu, ürün taleplerinin WhatsApp veya e-posta ile yönlendirildiği seçilmiş bir inşaat dikeyi."
    ),
    image: "/assets/catalog/construction-tiles.svg",
  },
  {
    slug: "vehicles",
    label: text("Vehicles", "Vehicles", "Araçlar"),
    summary: text(
      "Passenger cars, SUVs, vans, pickups, and commercial vehicles sourced from the Turkish market.",
      "Passenger cars, SUVs, vans, pickups, and commercial vehicles sourced from the Turkish market.",
      "Türkiye pazarından temin edilen binek otomobiller, SUV'lar, van'ler, pickup'lar ve ticari araçlar."
    ),
    intro: text(
      "A vehicle vertical built for showrooms, field contacts, and qualified export conversations.",
      "A vehicle vertical built for showrooms, field contacts, and qualified export conversations.",
      "Showroom'lar, saha temasları ve nitelikli ihracat görüşmeleri için oluşturulmuş araç dikeyi."
    ),
    image: "/assets/catalog/vehicle-suv.svg",
  },
]

export const categories: CatalogCategory[] = [
  {
    slug: "tiles-ceramics",
    verticalSlug: "construction",
    label: text("Tiles & Ceramics", "Tiles & Ceramics", "Fayans ve Seramik"),
    summary: text(
      "Tile collections and finishes with marble, wood, and stone effects.",
      "Tile collections and finishes with marble, wood, and stone effects.",
      "Mermer, ahşap ve taş efektli fayans koleksiyonları ve yüzeyler."
    ),
  },
  {
    slug: "doors-collection",
    verticalSlug: "construction",
    label: text("Doors Collection", "Doors Collection", "Kapı Koleksiyonu"),
    summary: text(
      "Interior, ISO, and security doors for contemporary projects.",
      "Interior, ISO, and security doors for contemporary projects.",
      "Çağdaş projeler için iç kapılar, ISO ve güvenlik kapıları."
    ),
  },
  {
    slug: "bathroom-sanitary",
    verticalSlug: "construction",
    label: text("Bathroom & Sanitary", "Bathroom & Sanitary", "Banyo ve Sıhhi Tesisat"),
    summary: text(
      "WC, washbasins, faucets, showers, baths, and fitted furniture.",
      "WC, washbasins, faucets, showers, baths, and fitted furniture.",
      "Klozetler, lavabolar, armatürler, duşlar, küvetler ve banyo mobilyaları."
    ),
  },
  {
    slug: "mirrors-collection",
    verticalSlug: "construction",
    label: text("Mirrors Collection", "Mirrors Collection", "Aynalar Koleksiyonu"),
    summary: text(
      "LED mirrors, round mirrors, rectangular mirrors, and arch mirrors.",
      "LED mirrors, round mirrors, rectangular mirrors, and arch mirrors.",
      "LED aynalar, yuvarlak aynalar, dikdörtgen aynalar ve kemerli aynalar."
    ),
  },
  {
    slug: "aluminium-systems",
    verticalSlug: "construction",
    label: text("Aluminium Systems", "Aluminium Systems", "Alüminyum Sistemler"),
    summary: text(
      "Windows, sliding doors, curtain walls, and aluminium profiles.",
      "Windows, sliding doors, curtain walls, and aluminium profiles.",
      "Pencereler, sürme kapılar, giydirme cepheler ve alüminyum profiller."
    ),
  },
  {
    slug: "additional-architectural",
    verticalSlug: "construction",
    label: text(
      "Additional / Architectural",
      "Additional / Architectural",
      "Ek / Mimari"
    ),
    summary: text(
      "Glass accessories, railings, cladding, ceilings, lighting, and decorative panels.",
      "Glass accessories, railings, cladding, ceilings, lighting, and decorative panels.",
      "Cam aksesuarları, korkuluklar, kaplamalar, tavanlar, aydınlatma ve decorative paneller."
    ),
  },
  {
    slug: "passenger-cars",
    verticalSlug: "vehicles",
    label: text("Passenger Cars", "Passenger Cars", "Binek Otomobiller"),
    summary: text(
      "Everyday and premium passenger vehicles for export conversations.",
      "Everyday and premium passenger vehicles for export conversations.",
      "İhracat görüşmeleri için günlük ve premium binek araçlar."
    ),
  },
  {
    slug: "suv-crossovers",
    verticalSlug: "vehicles",
    label: text("SUV / Crossovers", "SUV / Crossovers", "SUV / Crossover"),
    summary: text(
      "High-demand SUVs and crossover models sourced through showrooms and field contacts.",
      "High-demand SUVs and crossover models sourced through showrooms and field contacts.",
      "Showroom'lar ve saha temasları üzerinden temin edilen yüksek talep gören SUV ve crossover modelleri."
    ),
  },
  {
    slug: "vans-pickups",
    verticalSlug: "vehicles",
    label: text("Vans / Pickups", "Vans / Pickups", "Van / Pickup"),
    summary: text(
      "Utility vans and pickups for commercial and mixed-use requirements.",
      "Utility vans and pickups for commercial and mixed-use requirements.",
      "Ticari ve karma kullanım ihtiyaçları için utility van'ler ve pickup'lar."
    ),
  },
  {
    slug: "commercial-vehicles",
    verticalSlug: "vehicles",
    label: text(
      "Commercial Vehicles",
      "Commercial Vehicles",
      "Ticari Araçlar"
    ),
    summary: text(
      "Fleet-ready vehicles for transport, logistics, and commercial operations.",
      "Fleet-ready vehicles for transport, logistics, and commercial operations.",
      "Taşıma, lojistik ve ticari operasyonlar için filoya hazır araçlar."
    ),
  },
]

export const collections: CatalogCollection[] = [
  {
    slug: "tile-collections",
    verticalSlug: "construction",
    categorySlug: "tiles-ceramics",
    label: text("Tile Collections", "Tile Collections", "Fayans Koleksiyonları"),
    summary: text(
      "Carrara, stone, and cement-look tile selections.",
      "Carrara, stone, and cement-look tile selections.",
      "Carrara, taş ve çimento görünümlü fayans seçenekleri."
    ),
  },
  {
    slug: "tile-finishes-effects",
    verticalSlug: "construction",
    categorySlug: "tiles-ceramics",
    label: text(
      "Tile Finishes & Effects",
      "Tile Finishes & Effects",
      "Fayans Yüzeyleri ve Efektleri"
    ),
    summary: text(
      "Marble, wood, and textured finishes for interior and exterior use.",
      "Marble, wood, and textured finishes for interior and exterior use.",
      "İç ve dış kullanım için mermer, ahşap ve dokulu yüzeyler."
    ),
  },
  {
    slug: "interior-doors",
    verticalSlug: "construction",
    categorySlug: "doors-collection",
    label: text("Interior Doors", "Interior Doors", "İç Kapılar"),
    summary: text(
      "Contemporary interior doors for residential and hospitality projects.",
      "Contemporary interior doors for residential and hospitality projects.",
      "Konut ve otel projeleri için çağdaş iç kapılar."
    ),
  },
  {
    slug: "iso-security-doors",
    verticalSlug: "construction",
    categorySlug: "doors-collection",
    label: text("ISO & Security Doors", "ISO & Security Doors", "ISO ve Güvenlik Kapıları"),
    summary: text(
      "Reinforced doors for secure and insulated applications.",
      "Reinforced doors for secure and insulated applications.",
      "Güvenli ve yalıtımlı uygulamalar için güçlendirilmiş kapılar."
    ),
  },
  {
    slug: "wc-washbasins",
    verticalSlug: "construction",
    categorySlug: "bathroom-sanitary",
    label: text("WC & Washbasins", "WC & Washbasins", "Klozet ve Lavabolar"),
    summary: text(
      "Wall-hung WC sets and basin selections.",
      "Wall-hung WC sets and basin selections.",
      "Asma klozet setleri ve lavabo seçenekleri."
    ),
  },
  {
    slug: "faucets-shower-systems",
    verticalSlug: "construction",
    categorySlug: "bathroom-sanitary",
    label: text(
      "Faucets & Shower Systems",
      "Faucets & Shower Systems",
      "Armatür ve Duş Sistemleri"
    ),
    summary: text(
      "Chrome mixers, shower columns, enclosures, and bath fittings.",
      "Chrome mixers, shower columns, enclosures, and bath fittings.",
      "Krom bataryalar, duş kolonları, kabinler ve banyo armatürleri."
    ),
  },
  {
    slug: "mirrors",
    verticalSlug: "construction",
    categorySlug: "mirrors-collection",
    label: text("Mirrors", "Mirrors", "Aynalar"),
    summary: text(
      "Round LED mirrors, rectangular mirrors, and arch shapes.",
      "Round LED mirrors, rectangular mirrors, and arch shapes.",
      "Yuvarlak LED aynalar, dikdörtgen aynalar ve kemer formları."
    ),
  },
  {
    slug: "windows",
    verticalSlug: "construction",
    categorySlug: "aluminium-systems",
    label: text("Windows", "Windows", "Pencereler"),
    summary: text(
      "Aluminium windows and frame systems.",
      "Aluminium windows and frame systems.",
      "Alüminyum pencereler ve çerçeve sistemleri."
    ),
  },
  {
    slug: "doors-accessories",
    verticalSlug: "construction",
    categorySlug: "aluminium-systems",
    label: text("Doors & Accessories", "Doors & Accessories", "Kapı ve Aksesuarlar"),
    summary: text(
      "Sliding doors, hardware, and related accessories.",
      "Sliding doors, hardware, and related accessories.",
      "Sürme kapılar, donanım ve ilgili aksesuarlar."
    ),
  },
  {
    slug: "glass-accessories",
    verticalSlug: "construction",
    categorySlug: "additional-architectural",
    label: text(
      "Glass & Accessories",
      "Glass & Accessories",
      "Cam ve Aksesuarlar"
    ),
    summary: text(
      "Glass balustrades, chrome hardware, and finishing details.",
      "Glass balustrades, chrome hardware, and finishing details.",
      "Cam korkuluklar, krom donanım ve bitiş detayları."
    ),
  },
  {
    slug: "other-building-materials",
    verticalSlug: "construction",
    categorySlug: "additional-architectural",
    label: text(
      "Other Building Materials",
      "Other Building Materials",
      "Diğer İnşaat Malzemeleri"
    ),
    summary: text(
      "Ceilings, lighting, wall panels, and decorative surfaces.",
      "Ceilings, lighting, wall panels, and decorative surfaces.",
      "Tavanlar, aydınlatma, duvar panelleri ve decorative yüzeyler."
    ),
  },
  {
    slug: "premium-sedans",
    verticalSlug: "vehicles",
    categorySlug: "passenger-cars",
    label: text("Premium Sedans", "Premium Sedans", "Premium Sedanlar"),
    summary: text(
      "Comfort-oriented passenger cars with export appeal.",
      "Comfort-oriented passenger cars with export appeal.",
      "İhracat cazibesi olan konfor odaklı binek araçlar."
    ),
  },
  {
    slug: "premium-suv",
    verticalSlug: "vehicles",
    categorySlug: "suv-crossovers",
    label: text("Premium SUV", "Premium SUV", "Premium SUV"),
    summary: text(
      "High-demand SUV models for retail and fleet buyers.",
      "High-demand SUV models for retail and fleet buyers.",
      "Perakende ve filo alıcıları için yüksek talep gören SUV modelleri."
    ),
  },
  {
    slug: "utility-vans",
    verticalSlug: "vehicles",
    categorySlug: "vans-pickups",
    label: text("Utility Vans", "Utility Vans", "Utility Van'ler"),
    summary: text(
      "Flexible vans for passengers, cargo, or mixed use.",
      "Flexible vans for passengers, cargo, or mixed use.",
      "Yolcu, yük veya karma kullanım için esnek van'ler."
    ),
  },
  {
    slug: "fleet-vehicles",
    verticalSlug: "vehicles",
    categorySlug: "commercial-vehicles",
    label: text("Fleet Vehicles", "Fleet Vehicles", "Filo Araçları"),
    summary: text(
      "Commercial vehicles suited to logistics and transport operations.",
      "Commercial vehicles suited to logistics and transport operations.",
      "Lojistik ve taşıma operasyonlarına uygun ticari araçlar."
    ),
  },
]

export const products: CatalogProduct[] = [
  {
    slug: "carrara-white-60x60",
    verticalSlug: "construction",
    categorySlug: "tiles-ceramics",
    collectionSlug: "tile-collections",
    title: text("Carrara White 60×60", "Carrara White 60×60", "Carrara White 60×60"),
    excerpt: text(
      "Bright marble-look tile with a calm premium finish.",
      "Bright marble-look tile with a calm premium finish.",
      "Sakin ve premium görünümlü parlak mermer efektli fayans."
    ),
    description: text(
      "A versatile ceramic tile for interior projects that need a clean, reflective, and elegant surface.",
      "A versatile ceramic tile for interior projects that need a clean, reflective, and elegant surface.",
      "Temiz, yansıtıcı ve zarif bir yüzeye ihtiyaç duyan iç mekan projeleri için çok yönlü bir seramik fayans."
    ),
    status: text("On request", "On request", "Talep üzerine"),
    image: "/assets/catalog/construction-tiles.svg",
    featured: true,
    attributes: [
      attribute("Format", "60 × 60 cm"),
      attribute("Finish", "Marble effect"),
      attribute("Use", "Indoor / outdoor"),
    ],
  },
  {
    slug: "grey-cement-60x60",
    verticalSlug: "construction",
    categorySlug: "tiles-ceramics",
    collectionSlug: "tile-finishes-effects",
    title: text("Grey Cement 60×60", "Grey Cement 60×60", "Grey Cement 60×60"),
    excerpt: text(
      "Industrial cement look for contemporary interiors.",
      "Industrial cement look for contemporary interiors.",
      "Çağdaş iç mekanlar için endüstriyel çimento görünümü."
    ),
    description: text(
      "A durable large-format tile designed for modern living spaces and architectural projects.",
      "A durable large-format tile designed for modern living spaces and architectural projects.",
      "Modern yaşam alanları ve mimari projeler için tasarlanmış dayanıklı büyük formatlı bir fayans."
    ),
    status: text("On request", "On request", "Talep üzerine"),
    image: "/assets/catalog/construction-tiles.svg",
    featured: true,
    attributes: [
      attribute("Format", "60 × 60 cm"),
      attribute("Finish", "Cement effect"),
      attribute("Use", "Indoor / outdoor"),
    ],
  },
  {
    slug: "interior-door-1-01",
    verticalSlug: "construction",
    categorySlug: "doors-collection",
    collectionSlug: "interior-doors",
    title: text("Interior Door 1-01", "Interior Door 1-01", "İç Kapı 1-01"),
    excerpt: text(
      "Contemporary interior door for premium residential spaces.",
      "Contemporary interior door for premium residential spaces.",
      "Premium konut alanları için çağdaş iç kapı."
    ),
    description: text(
      "A clean-lined door model suited to modern apartments, villas, and hospitality projects.",
      "A clean-lined door model suited to modern apartments, villas, and hospitality projects.",
      "Modern daireler, villalar ve otel projeleri için uygun, sade çizgili bir kapı modeli."
    ),
    status: text("On request", "On request", "Talep üzerine"),
    image: "/assets/catalog/construction-door.svg",
    featured: false,
    attributes: [
      attribute("Style", "Contemporary"),
      attribute("Use", "Interior"),
      attribute("Finish", "Customisable"),
    ],
  },
  {
    slug: "wall-hung-wc-set",
    verticalSlug: "construction",
    categorySlug: "bathroom-sanitary",
    collectionSlug: "wc-washbasins",
    title: text("Wall-hung WC Set", "Wall-hung WC Set", "Asma Klozet Seti"),
    excerpt: text(
      "Modern sanitary set for clean and compact bathrooms.",
      "Modern sanitary set for clean and compact bathrooms.",
      "Temiz ve kompakt banyolar için modern sıhhi tesisat seti."
    ),
    description: text(
      "A public-facing sanitary set for projects that need a refined, minimal bathroom specification.",
      "A public-facing sanitary set for projects that need a refined, minimal bathroom specification.",
      "İnce ve minimal bir banyo spesifikasyonuna ihtiyaç duyan projeler için halka açık bir sıhhi tesisat seti."
    ),
    status: text("On request", "On request", "Talep üzerine"),
    image: "/assets/catalog/construction-sanitary.svg",
    featured: true,
    attributes: [
      attribute("Type", "Wall-hung WC"),
      attribute("Pairing", "Washbasin set"),
      attribute("Finish", "Chrome details"),
    ],
  },
  {
    slug: "led-arch-mirror",
    verticalSlug: "construction",
    categorySlug: "mirrors-collection",
    collectionSlug: "mirrors",
    title: text("LED Arch Mirror", "LED Arch Mirror", "LED Kemer Ayna"),
    excerpt: text(
      "Soft arch mirror with a premium illuminated edge.",
      "Soft arch mirror with a premium illuminated edge.",
      "Premium aydınlatmalı kenara sahip yumuşak kemerli ayna."
    ),
    description: text(
      "A decorative mirror option for bathrooms, dressing areas, and hospitality interiors.",
      "A decorative mirror option for bathrooms, dressing areas, and hospitality interiors.",
      "Banyolar, giyinme alanları ve otel iç mekanları için dekoratif bir ayna seçeneği."
    ),
    status: text("On request", "On request", "Talep üzerine"),
    image: "/assets/catalog/construction-mirror.svg",
    featured: false,
    attributes: [
      attribute("Shape", "Arch"),
      attribute("Lighting", "LED edge"),
      attribute("Use", "Bathroom / decor"),
    ],
  },
  {
    slug: "aluminium-sliding-door",
    verticalSlug: "construction",
    categorySlug: "aluminium-systems",
    collectionSlug: "doors-accessories",
    title: text(
      "Aluminium Sliding Door",
      "Aluminium Sliding Door",
      "Alüminyum Sürme Kapı"
    ),
    excerpt: text(
      "Large-format sliding system for modern architecture.",
      "Large-format sliding system for modern architecture.",
      "Modern mimari için büyük formatlı sürme sistem."
    ),
    description: text(
      "A high-visibility aluminium solution for villas, showrooms, and commercial façades.",
      "A high-visibility aluminium solution for villas, showrooms, and commercial façades.",
      "Villalar, showroom'lar ve ticari cepheler için yüksek görünürlüklü bir alüminyum çözüm."
    ),
    status: text("On request", "On request", "Talep üzerine"),
    image: "/assets/catalog/construction-aluminium.svg",
    featured: true,
    attributes: [
      attribute("System", "Sliding door"),
      attribute("Frame", "Aluminium"),
      attribute("Use", "Façade / interior"),
    ],
  },
  {
    slug: "glass-guard-rail",
    verticalSlug: "construction",
    categorySlug: "additional-architectural",
    collectionSlug: "glass-accessories",
    title: text("Glass Guard Rail", "Glass Guard Rail", "Cam Korkuluk"),
    excerpt: text(
      "Clean glass balustrade solution for premium finishes.",
      "Clean glass balustrade solution for premium finishes.",
      "Premium bitişler için temiz cam korkuluk çözümü."
    ),
    description: text(
      "Architectural glass hardware for terraces, stairs, balconies, and public spaces.",
      "Architectural glass hardware for terraces, stairs, balconies, and public spaces.",
      "Teraslar, merdivenler, balkonlar ve kamusal alanlar için mimari cam donanımı."
    ),
    status: text("On request", "On request", "Talep üzerine"),
    image: "/assets/catalog/construction-aluminium.svg",
    featured: false,
    attributes: [
      attribute("Type", "Balustrade"),
      attribute("Material", "Glass + chrome"),
      attribute("Use", "Indoor / outdoor"),
    ],
  },
  {
    slug: "toyota-land-cruiser-2021",
    verticalSlug: "vehicles",
    categorySlug: "suv-crossovers",
    collectionSlug: "premium-suv",
    title: text("Toyota Land Cruiser 2021", "Toyota Land Cruiser 2021", "Toyota Land Cruiser 2021"),
    excerpt: text(
      "Premium SUV with strong export demand and field-ready appeal.",
      "Premium SUV with strong export demand and field-ready appeal.",
      "Güçlü ihracat talebi ve saha kullanımına uygun premium SUV."
    ),
    description: text(
      "A high-demand SUV suitable for buyers looking for a strong marketable vehicle with a clear export story.",
      "A high-demand SUV suitable for buyers looking for a strong marketable vehicle with a clear export story.",
      "Güçlü bir ihracat hikayesi olan, pazarlanabilir bir araç arayan alıcılar için yüksek talep gören SUV."
    ),
    status: text("On request", "On request", "Talep üzerine"),
    image: "/assets/catalog/vehicle-suv.svg",
    featured: true,
    attributes: [
      attribute("Brand", "Toyota"),
      attribute("Model", "Land Cruiser"),
      attribute("Year", "2021"),
      attribute("Condition", "Used / export-ready"),
    ],
  },
  {
    slug: "hyundai-staria-2022",
    verticalSlug: "vehicles",
    categorySlug: "vans-pickups",
    collectionSlug: "utility-vans",
    title: text("Hyundai Staria 2022", "Hyundai Staria 2022", "Hyundai Staria 2022"),
    excerpt: text(
      "Large-format utility van for passenger or cargo use.",
      "Large-format utility van for passenger or cargo use.",
      "Yolcu veya yük kullanımı için büyük formatlı utility van."
    ),
    description: text(
      "A versatile van platform for buyers who need flexible seating, cargo, or mixed-use transport.",
      "A versatile van platform for buyers who need flexible seating, cargo, or mixed-use transport.",
      "Esnek koltuk düzeni, yük alanı veya karma kullanım taşımacılığına ihtiyaç duyan alıcılar için çok yönlü bir van platformu."
    ),
    status: text("On request", "On request", "Talep üzerine"),
    image: "/assets/catalog/vehicle-commercial.svg",
    featured: false,
    attributes: [
      attribute("Brand", "Hyundai"),
      attribute("Model", "Staria"),
      attribute("Year", "2022"),
      attribute("Condition", "Used / export-ready"),
    ],
  },
  {
    slug: "volkswagen-crafter-2020",
    verticalSlug: "vehicles",
    categorySlug: "commercial-vehicles",
    collectionSlug: "fleet-vehicles",
    title: text(
      "Volkswagen Crafter 2020",
      "Volkswagen Crafter 2020",
      "Volkswagen Crafter 2020"
    ),
    excerpt: text(
      "Fleet-oriented commercial vehicle for logistics and operations.",
      "Fleet-oriented commercial vehicle for logistics and operations.",
      "Lojistik ve operasyonlar için filo odaklı ticari araç."
    ),
    description: text(
      "A commercial vehicle option that suits transport, delivery, and business fleet requirements.",
      "A commercial vehicle option that suits transport, delivery, and business fleet requirements.",
      "Taşıma, teslimat ve iş filosu ihtiyaçlarına uygun ticari araç seçeneği."
    ),
    status: text("On request", "On request", "Talep üzerine"),
    image: "/assets/catalog/vehicle-commercial.svg",
    featured: true,
    attributes: [
      attribute("Brand", "Volkswagen"),
      attribute("Model", "Crafter"),
      attribute("Year", "2020"),
      attribute("Condition", "Used / export-ready"),
    ],
  },
  {
    slug: "toyota-corolla-cross-2023",
    verticalSlug: "vehicles",
    categorySlug: "passenger-cars",
    collectionSlug: "premium-sedans",
    title: text(
      "Toyota Corolla Cross 2023",
      "Toyota Corolla Cross 2023",
      "Toyota Corolla Cross 2023"
    ),
    excerpt: text(
      "Compact passenger vehicle with broad international appeal.",
      "Compact passenger vehicle with broad international appeal.",
      "Geniş uluslararası çekiciliğe sahip kompakt binek araç."
    ),
    description: text(
      "A passenger car positioned for buyers who want a modern model with an easy export profile.",
      "A passenger car positioned for buyers who want a modern model with an easy export profile.",
      "Kolay ihracat profiline sahip modern bir model isteyen alıcılar için konumlanan bir binek araç."
    ),
    status: text("On request", "On request", "Talep üzerine"),
    image: "/assets/catalog/vehicle-suv.svg",
    featured: false,
    attributes: [
      attribute("Brand", "Toyota"),
      attribute("Model", "Corolla Cross"),
      attribute("Year", "2023"),
      attribute("Condition", "Used / export-ready"),
    ],
  },
]

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: text(
      "Product selection or custom brief",
      "Product selection or custom brief",
      "Ürün seçimi veya özel talep"
    ),
    body: text(
      "Pick from the catalog or share a custom sourcing need.",
      "Pick from the catalog or share a custom sourcing need.",
      "Katalogdan seçin veya özel bir tedarik ihtiyacı paylaşın."
    ),
  },
  {
    step: 2,
    title: text(
      "Supplier research and quotation",
      "Supplier research and quotation",
      "Tedarikçi araştırması ve teklif"
    ),
    body: text(
      "The team researches suppliers or showrooms, aligns the quotation, and confirms the request.",
      "The team researches suppliers or showrooms, aligns the quotation, and confirms the request.",
      "Ekip tedarikçileri veya showroom'ları araştırır, teklifi netleştirir ve talebi onaylar."
    ),
  },
  {
    step: 3,
    title: text(
      "Production and quality control",
      "Production and quality control",
      "Üretim ve kalite kontrol"
    ),
    body: text(
      "The order is monitored in Turkey with quality follow-up before export.",
      "The order is monitored in Turkey with quality follow-up before export.",
      "Sipariş, ihracattan önce Türkiye'de kalite takibiyle izlenir."
    ),
  },
  {
    step: 4,
    title: text(
      "Packaging and export preparation",
      "Packaging and export preparation",
      "Paketleme ve ihracat hazırlığı"
    ),
    body: text(
      "Goods are packed and prepared for the export flow.",
      "Goods are packed and prepared for the export flow.",
      "Ürünler paketlenir ve ihracat akışına hazırlanır."
    ),
  },
  {
    step: 5,
    title: text(
      "Delivery coordination",
      "Delivery coordination",
      "Teslimat koordinasyonu"
    ),
    body: text(
      "Delivery is coordinated through the buyer's freight partner or a ZAT.SOURCING logistics partner.",
      "Delivery is coordinated through the buyer's freight partner or a ZAT.SOURCING logistics partner.",
      "Teslimat, alıcının nakliye partneri veya bir ZAT.SOURCING lojistik partneri üzerinden koordine edilir."
    ),
  },
]

export const servicePillars: ServicePillar[] = [
  {
    title: text(
      "Product sourcing",
      "Product sourcing",
      "Ürün tedariki"
    ),
    body: text(
      "Find the right products for a project or market.",
      "Find the right products for a project or market.",
      "Bir proje veya pazar için doğru ürünleri bulun."
    ),
  },
  {
    title: text(
      "Manufacturer and supplier search",
      "Manufacturer and supplier search",
      "Üretici ve tedarikçi arama"
    ),
    body: text(
      "Search Turkish suppliers and suitable showrooms.",
      "Search Turkish suppliers and suitable showrooms.",
      "Türk tedarikçileri ve uygun showroom'ları arayın."
    ),
  },
  {
    title: text(
      "Commercial intermediation",
      "Commercial intermediation",
      "Ticari aracılık"
    ),
    body: text(
      "Bridge the buyer and supplier conversation with clarity.",
      "Bridge the buyer and supplier conversation with clarity.",
      "Alıcı ve tedarikçi arasındaki iletişimi net biçimde kurun."
    ),
  },
  {
    title: text(
      "Private label and OEM",
      "Private label and OEM",
      "Private label ve OEM"
    ),
    body: text(
      "Support branded and custom production requests.",
      "Support branded and custom production requests.",
      "Markalı ve özel üretim taleplerini destekleyin."
    ),
  },
  {
    title: text(
      "Order and quality follow-up",
      "Order and quality follow-up",
      "Sipariş ve kalite takibi"
    ),
    body: text(
      "Track the request through production and quality control.",
      "Track the request through production and quality control.",
      "Talebi üretim ve kalite kontrol boyunca takip edin."
    ),
  },
  {
    title: text(
      "Export and shipping coordination",
      "Export and shipping coordination",
      "İhracat ve sevkiyat koordinasyonu"
    ),
    body: text(
      "Coordinate the final export and delivery path.",
      "Coordinate the final export and delivery path.",
      "Nihai ihracat ve teslimat yolunu koordine edin."
    ),
  },
]

export const socialLinks = [
  {
    label: text("WhatsApp", "WhatsApp", "WhatsApp"),
    href: `https://wa.me/${contact.whatsappNumber}`,
  },
  {
    label: text("Email", "Email", "E-posta"),
    href: `mailto:${contact.email}`,
  },
]

export function isLanguage(value: string): value is Language {
  return languages.includes(value as Language)
}

export function text(fr: string, en: string, tr: string): LocalizedText {
  return { fr, en, tr }
}

export function localize(value: LocalizedText, language: Language) {
  return value[language]
}

export function attribute(label: string, value: string): Attribute {
  return {
    label: text(label, label, label),
    value: text(value, value, value),
  }
}

export function getVertical(slug: VerticalSlug) {
  return verticals.find((vertical) => vertical.slug === slug)
}

export function getCategory(slug: CategorySlug) {
  return categories.find((category) => category.slug === slug)
}

export function getCollection(slug: CollectionSlug) {
  return collections.find((collection) => collection.slug === slug)
}

export function getProduct(slug: ProductSlug) {
  return products.find((product) => product.slug === slug)
}

export function getCategoriesForVertical(verticalSlug: VerticalSlug) {
  return categories.filter((category) => category.verticalSlug === verticalSlug)
}

export function getCollectionsForCategory(categorySlug: CategorySlug) {
  return collections.filter((collection) => collection.categorySlug === categorySlug)
}

export function getProductsForVertical(verticalSlug: VerticalSlug) {
  return products.filter((product) => product.verticalSlug === verticalSlug)
}

export function getProductsForCategory(categorySlug: CategorySlug) {
  return products.filter((product) => product.categorySlug === categorySlug)
}

export function getProductsForCollection(collectionSlug: CollectionSlug) {
  return products.filter((product) => product.collectionSlug === collectionSlug)
}

export function getFeaturedProducts(verticalSlug?: VerticalSlug) {
  const scopedProducts = verticalSlug
    ? products.filter((product) => product.verticalSlug === verticalSlug)
    : products

  return scopedProducts.filter((product) => product.featured)
}

export function getRelatedProducts(productSlug: ProductSlug, limit = 3) {
  const product = getProduct(productSlug)
  if (!product) {
    return []
  }

  return products
    .filter(
      (candidate) =>
        candidate.slug !== product.slug &&
        candidate.verticalSlug === product.verticalSlug
    )
    .slice(0, limit)
}
