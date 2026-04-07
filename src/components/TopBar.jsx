'use client'

import TopBarSearch from './TopBarSearch'

export default function TopBar() {
  return (
    <div className="bg-black py-2 px-4 md:px-6 border-b border-white/5 text-white relative z-[1200]">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] md:text-xs min-w-0">
          <a href="tel:+917009007527" className="flex items-center hover:text-eurogold-400 transition-colors shrink-0">
            <i className="fas fa-phone mr-2 text-eurogold-400" aria-hidden />
            +91-7009007527
          </a>
          <a href="mailto:info@eurocert.in" className="flex items-center hover:text-eurogold-400 transition-colors shrink-0">
            <i className="fas fa-envelope mr-2 text-eurogold-400" aria-hidden />
            info@eurocert.in
          </a>
          <span className="hidden md:flex items-center text-white/50 shrink-0">
            <i className="fas fa-map-marker-alt mr-2 text-eurogold-400/80" aria-hidden />
            Panchkula, Haryana, India
          </span>
        </div>
        <TopBarSearch />
      </div>
    </div>
  )
}
