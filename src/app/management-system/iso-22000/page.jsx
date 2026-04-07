import ISO22000 from '@/ISO22000'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-system/iso-22000')

export default function Page() {
  return <ISO22000 />
}
