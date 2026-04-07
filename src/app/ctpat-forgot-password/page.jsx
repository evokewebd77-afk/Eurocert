import CTPATForgotPassword from '@/CTPATForgotPassword'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/ctpat-forgot-password')

export default function Page() {
  return <CTPATForgotPassword />
}
