import Machinery from '@/Machinery'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/machinery')

export default function Page() {
  return <Machinery />
}
