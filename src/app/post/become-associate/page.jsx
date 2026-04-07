import BecomeAssociate from '@/posts/BecomeAssociate'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/post/become-associate')

export default function Page() {
  return <BecomeAssociate />
}
