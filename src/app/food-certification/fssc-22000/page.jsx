import FSSC22000 from '@/pages/FSSC22000'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/food-certification/fssc-22000')

export default function Page() {
  return <FSSC22000 />
}
