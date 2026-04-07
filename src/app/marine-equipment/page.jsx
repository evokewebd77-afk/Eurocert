import MarineEquipment from '@/MarineEquipment'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/marine-equipment')

export default function Page() {
  return <MarineEquipment />
}
