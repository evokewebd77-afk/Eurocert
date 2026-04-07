import CECertification from '@/CECertification'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/ce-certification')

export default function Page() {
  return <CECertification />
}
