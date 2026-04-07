import RJC from '@/RJC'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/social-audits/rjc')

export default function Page() {
  return <RJC />
}
