import ISO22000CertificationMarks from '@/pages/ISO22000CertificationMarks'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/food-certification/iso-22000/certification-marks')

export default function Page() {
  return <ISO22000CertificationMarks />
}
