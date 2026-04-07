import SedexSelfAssessment from '@/posts/SedexSelfAssessment'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/post/sedex-self-assessment')

export default function Page() {
  return <SedexSelfAssessment />
}
