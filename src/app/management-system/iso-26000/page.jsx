import ISO26000 from '@/ISO26000'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-system/iso-26000')

export default function Page() {
  return <ISO26000 />
}
