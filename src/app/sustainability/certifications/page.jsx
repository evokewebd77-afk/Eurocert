import SustainabilityCertifications from '@/SustainabilityCertifications'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/sustainability/certifications')

export default function Page() {
  return <SustainabilityCertifications />
}
