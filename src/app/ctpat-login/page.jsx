import CTPATLogin from '@/CTPATLogin'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/ctpat-login')

export default function Page() {
  return <CTPATLogin />
}
