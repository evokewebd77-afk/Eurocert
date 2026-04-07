import FoSTaC from '@/pages/FoSTaC'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/food-certification/fostac')

export default function Page() {
  return <FoSTaC />
}
