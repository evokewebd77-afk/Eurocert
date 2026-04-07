import ISO27018 from '@/ISO27018'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-system/iso-27018')

export default function Page() {
  return <ISO27018 />
}
