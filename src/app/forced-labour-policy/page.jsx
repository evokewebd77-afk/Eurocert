import ForcedLabourPolicy from '@/ForcedLabourPolicy'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/forced-labour-policy')

export default function Page() {
  return <ForcedLabourPolicy />
}
