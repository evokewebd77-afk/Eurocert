import ISO27017 from '@/ISO27017'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-system/iso-27017')

export default function Page() {
  return <ISO27017 />
}
