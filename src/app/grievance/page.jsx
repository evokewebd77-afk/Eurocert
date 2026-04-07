import Grievance from '@/Grievance'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/grievance')

export default function Page() {
  return <Grievance />
}
