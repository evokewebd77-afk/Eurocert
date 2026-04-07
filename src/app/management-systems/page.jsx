import ManagementSystems from '@/ManagementSystems'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/management-systems')

export default function Page() {
  return <ManagementSystems />
}
