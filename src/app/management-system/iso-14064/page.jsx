import ISO14064 from '@/ISO14064'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-system/iso-14064')

export default function Page() {
  return <ISO14064 />
}
