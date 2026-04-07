import CTPAT from '@/CTPAT'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/social-audits/ctpat')

export default function Page() {
  return <CTPAT />
}
