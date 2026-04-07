'use client'

import { useState, useRef, useEffect, useLayoutEffect, useMemo, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { useRouter } from 'next/navigation'
import { SITE_SEARCH_INDEX } from '../data/siteSearchIndex'

const MAX_RESULTS = 5

function normalize(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

export default function TopBarSearch() {
  const [expanded, setExpanded] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const btnRef = useRef(null)
  const panelRef = useRef(null)
  const inputRef = useRef(null)
  const [panelStyle, setPanelStyle] = useState({ top: 48, right: 12 })
  const router = useRouter()

  useLayoutEffect(() => {
    if (!expanded || !btnRef.current) return
    const r = btnRef.current.getBoundingClientRect()
    const gap = 6
    setPanelStyle({
      top: r.bottom + gap,
      right: typeof window !== 'undefined' ? Math.max(12, window.innerWidth - r.right) : 12,
    })
  }, [expanded])

  const results = useMemo(() => {
    const q = normalize(query.trim())
    if (!q) return []
    return SITE_SEARCH_INDEX.filter((item) => {
      const blob = normalize(`${item.title} ${item.path} ${item.keywords || ''}`)
      return blob.includes(q)
    }).slice(0, MAX_RESULTS)
  }, [query])

  const go = useCallback(
    (path) => {
      router.push(path)
      setQuery('')
      setExpanded(false)
      setActive(0)
    },
    [router]
  )

  useEffect(() => {
    if (!expanded) return
    function handlePointerDown(e) {
      const t = e.target
      if (btnRef.current?.contains(t) || panelRef.current?.contains(t)) return
      setExpanded(false)
    }
    document.addEventListener('mousedown', handlePointerDown)
    return () => document.removeEventListener('mousedown', handlePointerDown)
  }, [expanded])

  useEffect(() => {
    if (expanded) {
      inputRef.current?.focus()
    } else {
      setQuery('')
      setActive(0)
    }
  }, [expanded])

  useEffect(() => {
    setActive(0)
  }, [query])

  function onKeyDown(e) {
    if (!query.trim()) {
      if (e.key === 'Enter' && results.length > 0) {
        e.preventDefault()
        go(results[0].path)
      }
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (results[active]) go(results[active].path)
    } else if (e.key === 'Escape') {
      e.preventDefault()
      setExpanded(false)
    }
  }

  const panel = expanded
    ? createPortal(
        <>
          <div className="fixed inset-0 z-[1285] bg-black/20 backdrop-blur-[1px]" aria-hidden />
          <div
            ref={panelRef}
            className="fixed z-[1300] w-[min(calc(100vw-1.25rem),260px)] rounded-lg border border-white/15 bg-[#0c1428] shadow-2xl shadow-black/70 p-2"
            style={{ top: panelStyle.top, right: panelStyle.right }}
            role="dialog"
            aria-label="Site search"
          >
            <div className="flex items-center gap-1.5 border-b border-white/10 pb-2 mb-1.5">
              <i className="fas fa-search text-eurogold-400/90 text-[10px] shrink-0 pl-1" aria-hidden />
              <input
                ref={inputRef}
                id="site-search-popover"
                type="search"
                autoComplete="off"
                placeholder="Search…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                className="flex-1 min-w-0 bg-transparent text-[11px] text-white placeholder:text-white/35 focus:outline-none py-1"
              />
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="shrink-0 w-7 h-7 rounded-md flex items-center justify-center text-white/45 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close search"
              >
                <i className="fas fa-times text-[10px]" />
              </button>
            </div>
            {query.trim() ? (
              <ul className="space-y-0.5" role="listbox">
                {results.length === 0 ? (
                  <li className="px-2 py-2 text-white/40 text-[10px] text-center">No match</li>
                ) : (
                  results.map((item, i) => (
                    <li key={item.path} role="option" aria-selected={i === active}>
                      <button
                        type="button"
                        className={`w-full text-left rounded-md px-2 py-1.5 transition-colors ${
                          i === active ? 'bg-eurogold-400/20 text-white' : 'text-white/75 hover:bg-white/5'
                        }`}
                        onMouseEnter={() => setActive(i)}
                        onClick={() => go(item.path)}
                      >
                        <span className="block heading-font text-[9px] font-bold uppercase tracking-wide text-eurogold-400/95 truncate">
                          {item.title}
                        </span>
                      </button>
                    </li>
                  ))
                )}
              </ul>
            ) : (
              <p className="text-[9px] text-white/35 px-2 py-1 text-center">Type to find a page</p>
            )}
          </div>
        </>,
        document.body
      )
    : null

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="shrink-0 flex items-center justify-center w-8 h-8 rounded-md border border-white/20 bg-white/5 text-eurogold-400 hover:bg-white/10 hover:border-eurogold-400/40 transition-colors"
        aria-expanded={expanded}
        aria-controls="site-search-popover"
        aria-label="Open search"
      >
        <i className="fas fa-search text-[11px]" aria-hidden />
      </button>
      {panel}
    </>
  )
}
