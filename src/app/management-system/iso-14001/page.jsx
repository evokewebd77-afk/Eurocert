import ISO14001 from '@/ISO14001'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-system/iso-14001')

export default function Page() {
  return <ISO14001 />
}
