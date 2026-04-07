import AlbertHeijn from '@/pages/AlbertHeijn'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/food-certification/albert-heijn')

export default function Page() {
  return <AlbertHeijn />
}
