import EUOrganic from '@/pages/EUOrganic'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/food-certification/eu-organic')

export default function Page() {
  return <EUOrganic />
}
