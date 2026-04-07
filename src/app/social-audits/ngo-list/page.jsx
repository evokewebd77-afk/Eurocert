import NGOList from '@/NGOList'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/social-audits/ngo-list')

export default function Page() {
  return <NGOList />
}
