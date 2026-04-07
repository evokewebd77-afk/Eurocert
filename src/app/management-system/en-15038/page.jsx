import EN15038 from '@/EN15038'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-system/en-15038')

export default function Page() {
  return <EN15038 />
}
