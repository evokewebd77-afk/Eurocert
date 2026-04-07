import GMPCertification from '@/GMPCertification'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/gmp-certification')

export default function Page() {
  return <GMPCertification />
}
