import ISO20000 from '@/ISO20000'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-system/iso-20000')

export default function Page() {
  return <ISO20000 />
}
