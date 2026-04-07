import ISO22716 from '@/ISO22716'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-system/iso-22716')

export default function Page() {
  return <ISO22716 />
}
