import ISO22000Complaints from '@/pages/ISO22000Complaints'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/food-certification/iso-22000/complaints')

export default function Page() {
  return <ISO22000Complaints />
}
