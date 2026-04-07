import CTPATRegister from '@/CTPATRegister'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/ctpat-register')

export default function Page() {
  return <CTPATRegister />
}
