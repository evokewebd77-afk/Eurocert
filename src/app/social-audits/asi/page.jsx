import ASI from '@/ASI'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/social-audits/asi')

export default function Page() {
  return <ASI />
}
