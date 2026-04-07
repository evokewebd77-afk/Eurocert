import ISO3834 from '@/ISO3834'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-system/iso-3834')

export default function Page() {
  return <ISO3834 />
}
