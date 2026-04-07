import PImark from '@/PImark'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/pi-mark')

export default function Page() {
  return <PImark />
}
