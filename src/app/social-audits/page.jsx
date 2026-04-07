import SocialAudits from '@/SocialAudits'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/social-audits')

export default function Page() {
  return <SocialAudits />
}
