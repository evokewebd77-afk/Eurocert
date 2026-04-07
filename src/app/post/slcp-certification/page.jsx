import SLCPCertification from '@/posts/SLCPCertification'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/post/slcp-certification')

export default function Page() {
  return <SLCPCertification />
}
