import EN15224 from '@/EN15224'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-system/en-15224')

export default function Page() {
  return <EN15224 />
}
