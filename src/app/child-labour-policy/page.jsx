import ChildLabourPolicy from '@/ChildLabourPolicy'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/child-labour-policy')

export default function Page() {
  return <ChildLabourPolicy />
}
