import ISO22000Food from '@/pages/ISO22000'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/food-certification/iso-22000')

export default function Page() {
  return <ISO22000Food />
}
