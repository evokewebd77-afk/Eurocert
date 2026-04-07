import ISO39001 from '@/ISO39001'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-system/iso-39001')

export default function Page() {
  return <ISO39001 />
}
