import ConstructionProducts from '@/ConstructionProducts'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/construction-products')

export default function Page() {
  return <ConstructionProducts />
}
