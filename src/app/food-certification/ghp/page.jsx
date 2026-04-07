import GHPFood from '@/pages/GHP'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/food-certification/ghp')

export default function Page() {
  return <GHPFood />
}
