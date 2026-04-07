import ISO9001 from '@/ISO9001'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-system/iso-9001')

export default function Page() {
  return <ISO9001 />
}
