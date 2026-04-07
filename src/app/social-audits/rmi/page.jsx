import RMI from '@/RMI'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/social-audits/rmi')

export default function Page() {
  return <RMI />
}
