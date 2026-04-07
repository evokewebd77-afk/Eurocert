import Training from '@/Training'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/training')

export default function Page() {
  return <Training />
}
