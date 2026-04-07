import RoHS from '@/RoHS'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/rohs')

export default function Page() {
  return <RoHS />
}
