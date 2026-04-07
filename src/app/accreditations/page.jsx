import Accreditations from '@/Accreditations'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/accreditations')

export default function Page() {
  return <Accreditations />
}
