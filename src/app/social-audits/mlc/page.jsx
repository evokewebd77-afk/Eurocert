import MLC from '@/MLC'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/social-audits/mlc')

export default function Page() {
  return <MLC />
}
