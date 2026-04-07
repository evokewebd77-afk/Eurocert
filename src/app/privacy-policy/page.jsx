import PrivacyPolicy from '@/PrivacyPolicy'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/privacy-policy')

export default function Page() {
  return <PrivacyPolicy />
}
