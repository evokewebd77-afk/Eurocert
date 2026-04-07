import ISO28000Social from '@/ISO28000Social'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/social-audits/iso-28000')

export default function Page() {
  return <ISO28000Social />
}
