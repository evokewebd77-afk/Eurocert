import AboutEurocert from '@/AboutEurocert'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/about')

export default function Page() {
  return <AboutEurocert />
}
