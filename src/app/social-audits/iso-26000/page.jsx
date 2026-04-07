import ISO26000Social from '@/ISO26000Social'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/social-audits/iso-26000')

export default function Page() {
  return <ISO26000Social />
}
