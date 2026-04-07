'use client'

import { AuthProvider } from '@/contexts/AuthContext'
import ConsentBanner from '@/components/ConsentBanner'
import RecentPosts from '@/components/RecentPosts'
import HeroContactPopup from '@/components/HeroContactPopup'

export default function Providers({ children }) {
  return (
    <AuthProvider>
      <ConsentBanner />
      <RecentPosts />
      <HeroContactPopup />
      {children}
    </AuthProvider>
  )
}
