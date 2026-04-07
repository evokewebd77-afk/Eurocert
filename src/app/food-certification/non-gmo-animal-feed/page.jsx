import NonGMOAnimalFeed from '@/pages/NonGMOAnimalFeed'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/food-certification/non-gmo-animal-feed')

export default function Page() {
  return <NonGMOAnimalFeed />
}
