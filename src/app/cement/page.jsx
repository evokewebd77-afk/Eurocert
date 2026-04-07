import Cement from '@/Cement'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/cement')

export default function Page() {
  return <Cement />
}
