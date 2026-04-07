import ISO45001 from '@/ISO45001'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-system/iso-45001')

export default function Page() {
  return <ISO45001 />
}
