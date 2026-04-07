import AdminLogin from '@/admin/AdminLogin'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/admin')

export default function Page() {
  return <AdminLogin />
}
