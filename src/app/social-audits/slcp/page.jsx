import SLCP from '@/SLCP'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/social-audits/slcp')

export default function Page() {
  return <SLCP />
}
