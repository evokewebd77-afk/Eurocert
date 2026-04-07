import SEDEX from '@/SEDEX'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/social-audits/sedex')

export default function Page() {
  return <SEDEX />
}
