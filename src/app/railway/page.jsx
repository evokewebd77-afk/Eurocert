import Railway from '@/Railway'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/railway')

export default function Page() {
  return <Railway />
}
