import ISO37001 from '@/ISO37001'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-system/iso-37001')

export default function Page() {
  return <ISO37001 />
}
