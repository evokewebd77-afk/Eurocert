import LVDEMC from '@/LVDEMC'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/lvd-emc')

export default function Page() {
  return <LVDEMC />
}
