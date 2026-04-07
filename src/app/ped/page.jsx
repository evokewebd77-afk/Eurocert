import PED from '@/PED'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/ped')

export default function Page() {
  return <PED />
}
