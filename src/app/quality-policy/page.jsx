import QualityPolicy from '@/QualityPolicy'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/quality-policy')

export default function Page() {
  return <QualityPolicy />
}
