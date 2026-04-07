import ISO28000 from '@/ISO28000'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-system/iso-28000')

export default function Page() {
  return <ISO28000 />
}
