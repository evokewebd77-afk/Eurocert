import CarbonFootprint from '@/CarbonFootprint'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/sustainability/carbon-footprint')

export default function Page() {
  return <CarbonFootprint />
}
