import BenefitsAssociate from '@/posts/BenefitsAssociate'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/post/benefits-associate')

export default function Page() {
  return <BenefitsAssociate />
}
