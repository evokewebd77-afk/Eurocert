import ISO37001Social from '@/ISO37001Social'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/social-audits/iso-37001')

export default function Page() {
  return <ISO37001Social />
}
