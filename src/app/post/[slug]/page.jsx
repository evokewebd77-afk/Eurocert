import DynamicPost from '@/admin/DynamicPost'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/post')

export default function Page() {
  return <DynamicPost />
}
