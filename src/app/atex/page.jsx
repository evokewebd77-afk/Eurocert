import ATEX from '@/ATEX'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/atex')

export default function Page() {
  return <ATEX />
}
