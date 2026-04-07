import AdminDashboard from '@/admin/AdminDashboard'
import ProtectedRoute from '@/admin/ProtectedRoute'

import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/admin/dashboard')

export default function Page() {
  return (
    <ProtectedRoute>
      <AdminDashboard />
    </ProtectedRoute>
  )
}
