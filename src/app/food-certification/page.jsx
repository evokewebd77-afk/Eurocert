import FoodCertification from '@/FoodCertification'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/food-certification')

export default function Page() {
  return <FoodCertification />
}
