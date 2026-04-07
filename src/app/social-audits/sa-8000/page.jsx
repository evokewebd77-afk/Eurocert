import SA8000 from '@/SA8000'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/social-audits/sa-8000')

export default function Page() {
  return <SA8000 />
}
