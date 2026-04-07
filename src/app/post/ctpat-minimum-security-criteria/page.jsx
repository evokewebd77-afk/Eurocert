import CTPATSecurityCriteria from '@/posts/CTPATSecurityCriteria'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/post/ctpat-minimum-security-criteria')

export default function Page() {
  return <CTPATSecurityCriteria />
}
