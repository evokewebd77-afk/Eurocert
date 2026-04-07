import BRC from '@/pages/BRC'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/food-certification/brc')

export default function Page() {
  return <BRC />
}
