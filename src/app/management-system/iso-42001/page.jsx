import ISO42001 from '@/ISO42001'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-system/iso-42001')

export default function Page() {
  return <ISO42001 />
}
