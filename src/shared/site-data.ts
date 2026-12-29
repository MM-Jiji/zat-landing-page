export const languages = ["fr", "en", "tr"] as const

export type Language = (typeof languages)[number]

export type VerticalSlug = "construction" | "vehicles" | "cosmetics"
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
  | "skincare"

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
  | "face-care"
  | "body-care"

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
  | "vitamin-c-serum-30ml"
  | "hyaluronic-moisturiser-50ml"
  | "shea-body-butter-200ml"

export type CatalogKind = VerticalSlug

// Attribute label/value are ids resolved through
// catalogData.attributes.labels.<id> / catalogData.attributes.values.<id>.
export type Attribute = {
  label: string
  value: string
}

export type CatalogVertical = {
  slug: VerticalSlug
  image: string
}

export type CatalogCategory = {
  slug: CategorySlug
  verticalSlug: VerticalSlug
}

export type CatalogCollection = {
  slug: CollectionSlug
  verticalSlug: VerticalSlug
  categorySlug: CategorySlug
}

export type CatalogProduct = {
  slug: ProductSlug
  verticalSlug: VerticalSlug
  categorySlug: CategorySlug
  collectionSlug: CollectionSlug
  image: string
  featured: boolean
  attributes: Attribute[]
}

export type ProcessStep = {
  step: number
}

export const contact = {
  whatsappNumber: "905431438876",
  whatsappDisplay: "+90 543 143 8876",
  email: "zatsourcing@mail.com",
  phone: "+90 543 143 8876",
}

export const verticals: CatalogVertical[] = [
  {
    slug: "construction",
    image: "/assets/catalog/construction-tiles.svg",
  },
  {
    slug: "vehicles",
    image: "/assets/catalog/vehicle-suv.svg",
  },
  {
    slug: "cosmetics",
    image: "/assets/cos.webp",
  },
]

export const categories: CatalogCategory[] = [
  { slug: "tiles-ceramics", verticalSlug: "construction" },
  { slug: "doors-collection", verticalSlug: "construction" },
  { slug: "bathroom-sanitary", verticalSlug: "construction" },
  { slug: "mirrors-collection", verticalSlug: "construction" },
  { slug: "aluminium-systems", verticalSlug: "construction" },
  { slug: "additional-architectural", verticalSlug: "construction" },
  { slug: "passenger-cars", verticalSlug: "vehicles" },
  { slug: "suv-crossovers", verticalSlug: "vehicles" },
  { slug: "vans-pickups", verticalSlug: "vehicles" },
  { slug: "commercial-vehicles", verticalSlug: "vehicles" },
  { slug: "skincare", verticalSlug: "cosmetics" },
]

export const collections: CatalogCollection[] = [
  {
    slug: "tile-collections",
    verticalSlug: "construction",
    categorySlug: "tiles-ceramics",
  },
  {
    slug: "tile-finishes-effects",
    verticalSlug: "construction",
    categorySlug: "tiles-ceramics",
  },
  {
    slug: "interior-doors",
    verticalSlug: "construction",
    categorySlug: "doors-collection",
  },
  {
    slug: "iso-security-doors",
    verticalSlug: "construction",
    categorySlug: "doors-collection",
  },
  {
    slug: "wc-washbasins",
    verticalSlug: "construction",
    categorySlug: "bathroom-sanitary",
  },
  {
    slug: "faucets-shower-systems",
    verticalSlug: "construction",
    categorySlug: "bathroom-sanitary",
  },
  {
    slug: "mirrors",
    verticalSlug: "construction",
    categorySlug: "mirrors-collection",
  },
  {
    slug: "windows",
    verticalSlug: "construction",
    categorySlug: "aluminium-systems",
  },
  {
    slug: "doors-accessories",
    verticalSlug: "construction",
    categorySlug: "aluminium-systems",
  },
  {
    slug: "glass-accessories",
    verticalSlug: "construction",
    categorySlug: "additional-architectural",
  },
  {
    slug: "other-building-materials",
    verticalSlug: "construction",
    categorySlug: "additional-architectural",
  },
  {
    slug: "premium-sedans",
    verticalSlug: "vehicles",
    categorySlug: "passenger-cars",
  },
  {
    slug: "premium-suv",
    verticalSlug: "vehicles",
    categorySlug: "suv-crossovers",
  },
  {
    slug: "utility-vans",
    verticalSlug: "vehicles",
    categorySlug: "vans-pickups",
  },
  {
    slug: "fleet-vehicles",
    verticalSlug: "vehicles",
    categorySlug: "commercial-vehicles",
  },
  {
    slug: "face-care",
    verticalSlug: "cosmetics",
    categorySlug: "skincare",
  },
  {
    slug: "body-care",
    verticalSlug: "cosmetics",
    categorySlug: "skincare",
  },
]

export const products: CatalogProduct[] = [
  {
    slug: "carrara-white-60x60",
    verticalSlug: "construction",
    categorySlug: "tiles-ceramics",
    collectionSlug: "tile-collections",
    image: "/assets/catalog/construction-tiles.svg",
    featured: true,
    attributes: [
      { label: "format", value: "size60x60" },
      { label: "finish", value: "marbleEffect" },
      { label: "use", value: "indoorOutdoor" },
    ],
  },
  {
    slug: "grey-cement-60x60",
    verticalSlug: "construction",
    categorySlug: "tiles-ceramics",
    collectionSlug: "tile-finishes-effects",
    image: "/assets/catalog/construction-tiles.svg",
    featured: true,
    attributes: [
      { label: "format", value: "size60x60" },
      { label: "finish", value: "cementEffect" },
      { label: "use", value: "indoorOutdoor" },
    ],
  },
  {
    slug: "interior-door-1-01",
    verticalSlug: "construction",
    categorySlug: "doors-collection",
    collectionSlug: "interior-doors",
    image: "/assets/catalog/construction-door.svg",
    featured: false,
    attributes: [
      { label: "style", value: "contemporary" },
      { label: "use", value: "interior" },
      { label: "finish", value: "customisable" },
    ],
  },
  {
    slug: "wall-hung-wc-set",
    verticalSlug: "construction",
    categorySlug: "bathroom-sanitary",
    collectionSlug: "wc-washbasins",
    image: "/assets/catalog/construction-sanitary.svg",
    featured: true,
    attributes: [
      { label: "type", value: "wallHungWc" },
      { label: "pairing", value: "washbasinSet" },
      { label: "finish", value: "chromeDetails" },
    ],
  },
  {
    slug: "led-arch-mirror",
    verticalSlug: "construction",
    categorySlug: "mirrors-collection",
    collectionSlug: "mirrors",
    image: "/assets/catalog/construction-mirror.svg",
    featured: false,
    attributes: [
      { label: "shape", value: "arch" },
      { label: "lighting", value: "ledEdge" },
      { label: "use", value: "bathroomDecor" },
    ],
  },
  {
    slug: "aluminium-sliding-door",
    verticalSlug: "construction",
    categorySlug: "aluminium-systems",
    collectionSlug: "doors-accessories",
    image: "/assets/catalog/construction-aluminium.svg",
    featured: true,
    attributes: [
      { label: "system", value: "slidingDoor" },
      { label: "frame", value: "aluminium" },
      { label: "use", value: "facadeInterior" },
    ],
  },
  {
    slug: "glass-guard-rail",
    verticalSlug: "construction",
    categorySlug: "additional-architectural",
    collectionSlug: "glass-accessories",
    image: "/assets/catalog/construction-aluminium.svg",
    featured: false,
    attributes: [
      { label: "type", value: "balustrade" },
      { label: "material", value: "glassChrome" },
      { label: "use", value: "indoorOutdoor" },
    ],
  },
  {
    slug: "toyota-land-cruiser-2021",
    verticalSlug: "vehicles",
    categorySlug: "suv-crossovers",
    collectionSlug: "premium-suv",
    image: "/assets/catalog/vehicle-suv.svg",
    featured: true,
    attributes: [
      { label: "brand", value: "toyota" },
      { label: "model", value: "landCruiser" },
      { label: "year", value: "year2021" },
      { label: "condition", value: "usedExportReady" },
    ],
  },
  {
    slug: "hyundai-staria-2022",
    verticalSlug: "vehicles",
    categorySlug: "vans-pickups",
    collectionSlug: "utility-vans",
    image: "/assets/catalog/vehicle-commercial.svg",
    featured: false,
    attributes: [
      { label: "brand", value: "hyundai" },
      { label: "model", value: "staria" },
      { label: "year", value: "year2022" },
      { label: "condition", value: "usedExportReady" },
    ],
  },
  {
    slug: "volkswagen-crafter-2020",
    verticalSlug: "vehicles",
    categorySlug: "commercial-vehicles",
    collectionSlug: "fleet-vehicles",
    image: "/assets/catalog/vehicle-commercial.svg",
    featured: true,
    attributes: [
      { label: "brand", value: "volkswagen" },
      { label: "model", value: "crafter" },
      { label: "year", value: "year2020" },
      { label: "condition", value: "usedExportReady" },
    ],
  },
  {
    slug: "toyota-corolla-cross-2023",
    verticalSlug: "vehicles",
    categorySlug: "passenger-cars",
    collectionSlug: "premium-sedans",
    image: "/assets/catalog/vehicle-suv.svg",
    featured: false,
    attributes: [
      { label: "brand", value: "toyota" },
      { label: "model", value: "corollaCross" },
      { label: "year", value: "year2023" },
      { label: "condition", value: "usedExportReady" },
    ],
  },
  {
    slug: "vitamin-c-serum-30ml",
    verticalSlug: "cosmetics",
    categorySlug: "skincare",
    collectionSlug: "face-care",
    image: "/assets/cos.webp",
    featured: true,
    attributes: [
      { label: "type", value: "serum" },
      { label: "ingredient", value: "vitaminC" },
      { label: "use", value: "dailySkincare" },
    ],
  },
  {
    slug: "hyaluronic-moisturiser-50ml",
    verticalSlug: "cosmetics",
    categorySlug: "skincare",
    collectionSlug: "face-care",
    image: "/assets/cos.webp",
    featured: true,
    attributes: [
      { label: "type", value: "moisturiser" },
      { label: "ingredient", value: "hyaluronicAcid" },
      { label: "use", value: "dailySkincare" },
    ],
  },
  {
    slug: "shea-body-butter-200ml",
    verticalSlug: "cosmetics",
    categorySlug: "skincare",
    collectionSlug: "body-care",
    image: "/assets/cos.webp",
    featured: false,
    attributes: [
      { label: "type", value: "bodyButter" },
      { label: "ingredient", value: "sheaButter" },
      { label: "use", value: "dailySkincare" },
    ],
  },
]

export const processSteps: ProcessStep[] = [
  { step: 1 },
  { step: 2 },
  { step: 3 },
  { step: 4 },
  { step: 5 },
]

export const servicePillars = [0, 1, 2, 3, 4, 5] as const

export function isLanguage(value: string): value is Language {
  return languages.includes(value as Language)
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
