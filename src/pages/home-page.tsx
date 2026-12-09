import { HomePageFeature } from "@/features/homepage/homepage-feature"
import { type Language } from "@/shared/site-data"

type HomePageProps = {
  language: Language
}

export function HomePage({ language }: HomePageProps) {
  return <HomePageFeature language={language} />
}
