import ISO18788 from '@/ISO18788'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-system/iso-18788')

export default function Page() {
  return <ISO18788 />
}
