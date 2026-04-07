import HomePage from '@/components/HomePage'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/')

export default function Page() {
  return <HomePage />
}
