import Sustainability from '@/Sustainability'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/sustainability')

export default function Page() {
  return <Sustainability />
}
