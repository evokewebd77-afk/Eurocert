'use client'

import { useEffect, useMemo, useState } from 'react'
import { usePathname } from 'next/navigation'
import { createPortal } from 'react-dom'

export default function HeroContactPopup() {
  const pathname = usePathname()
  const visible = useMemo(() => pathname !== '/', [pathname])
  const [heroTarget, setHeroTarget] = useState(null)

  useEffect(() => {
    if (!visible) {
      setHeroTarget(null)
      return
    }

    const timer = setTimeout(() => {
      const hero = document.querySelector(
        "section.relative.min-h-\\[60vh\\], section.relative.min-h-\\[55vh\\], section.relative.min-h-\\[45vh\\]"
      )
      setHeroTarget(hero || null)
    }, 0)

    return () => clearTimeout(timer)
  }, [pathname])

  if (!visible) return null

  function handleContactClick() {
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    window.dispatchEvent(new CustomEvent('open-engagement-drawer', { detail: { tab: 'contact' } }))
  }

  return (
    <>
      {heroTarget &&
        createPortal(
          <div className="absolute left-1/2 -translate-x-1/2 bottom-8 z-20">
            <button
              type="button"
              onClick={handleContactClick}
              className="inline-flex items-center gap-2 heading-font text-[10px] font-bold uppercase tracking-[0.2em] text-[#030a16] bg-eurogold-400 rounded-full px-6 py-3 hover:bg-eurogold-300 transition-all shadow-lg shadow-eurogold-400/30"
            >
              <i className="fas fa-envelope text-[9px]"></i>
              Contact Us
            </button>
          </div>,
          heroTarget
        )}
    </>
  )
}
