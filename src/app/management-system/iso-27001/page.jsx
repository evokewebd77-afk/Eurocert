import ISO27001 from '@/ISO27001'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-system/iso-27001')

export default function Page() {
  return <ISO27001 />
}
