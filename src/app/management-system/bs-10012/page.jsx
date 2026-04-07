import BS10012 from '@/BS10012'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-system/bs-10012')

export default function Page() {
  return <BS10012 />
}
