import WelderQualifications from '@/WelderQualifications'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/welder-qualifications')

export default function Page() {
  return <WelderQualifications />
}
