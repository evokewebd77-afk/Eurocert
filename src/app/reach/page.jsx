import REACH from '@/REACH'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/reach')

export default function Page() {
  return <REACH />
}
