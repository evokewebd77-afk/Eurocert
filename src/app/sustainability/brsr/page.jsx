import BRSR from '@/BRSR'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/sustainability/brsr')

export default function Page() {
  return <BRSR />
}
