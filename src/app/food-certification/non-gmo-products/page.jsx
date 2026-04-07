import NonGMOProducts from '@/pages/NonGMOProducts'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/food-certification/non-gmo-products')

export default function Page() {
  return <NonGMOProducts />
}
