'use client'

import { Suspense } from 'react'
import dynamic from 'next/dynamic'

const GlobalPresenceMap = dynamic(() => import('./GlobalPresenceMap'), {
  ssr: false,
  loading: () => (
    <div className="min-h-[420px] w-full bg-[#030a16] flex items-center justify-center text-white/40 text-sm">
      Loading map…
    </div>
  ),
})

export default function GlobalPresenceMapLazy() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[420px] w-full bg-[#030a16] flex items-center justify-center text-white/40 text-sm">
          Loading map…
        </div>
      }
    >
      <GlobalPresenceMap />
    </Suspense>
  )
}
