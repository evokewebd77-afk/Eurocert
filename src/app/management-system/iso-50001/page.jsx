import ISO50001 from '@/ISO50001'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-system/iso-50001')

export default function Page() {
  return <ISO50001 />
}
