import ISO55001 from '@/ISO55001'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-system/iso-55001')

export default function Page() {
  return <ISO55001 />
}
