import CertifiedClients from '@/CertifiedClients'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/certified-clients')

export default function Page() {
  return <CertifiedClients />
}
