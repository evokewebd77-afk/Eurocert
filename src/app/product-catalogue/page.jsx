import ProductCatalogue from '@/ProductCatalogue'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/product-catalogue')

export default function Page() {
  return <ProductCatalogue />
}
