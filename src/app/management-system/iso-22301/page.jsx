import ISO22301 from '@/ISO22301'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-system/iso-22301')

export default function Page() {
  return <ISO22301 />
}
