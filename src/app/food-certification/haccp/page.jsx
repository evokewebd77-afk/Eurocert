import HACCP from '@/pages/HACCP'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/food-certification/haccp')

export default function Page() {
  return <HACCP />
}
