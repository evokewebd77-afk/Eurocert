import Lifts from '@/Lifts'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/lifts')

export default function Page() {
  return <Lifts />
}
