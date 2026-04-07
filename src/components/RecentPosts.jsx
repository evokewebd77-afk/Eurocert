'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePosts } from '../hooks/usePosts'
import ContactFormBlock from './ContactFormBlock'

function formatDate(dateStr) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

export default function RecentPosts() {
  const { posts } = usePosts()
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState('posts')
  const [pulsePosts, setPulsePosts] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setPulsePosts(false), 10000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const handler = () => {
      setOpen(true)
      setTab('posts')
      setPulsePosts(false)
    }
    window.addEventListener('open-recent-posts', handler)
    return () => window.removeEventListener('open-recent-posts', handler)
  }, [])

  useEffect(() => {
    const handler = (e) => {
      setOpen(true)
      setTab(e.detail?.tab === 'contact' ? 'contact' : 'posts')
      setPulsePosts(false)
    }
    window.addEventListener('open-engagement-drawer', handler)
    return () => window.removeEventListener('open-engagement-drawer', handler)
  }, [])

  const tabBtn =
    'flex-1 py-3 px-2 heading-font text-[9px] font-bold uppercase tracking-wider transition-all rounded-xl border border-transparent '

  return (
    <>
      {/* Single slim bar: icon-only (no text) — news + contact */}
      <div
        className="fixed right-0 top-1/3 z-9998 -translate-y-1/2 flex flex-col w-11 sm:w-12 rounded-l-2xl overflow-hidden shadow-[0_0_28px_rgba(0,0,0,0.35)] border border-eurogold-400/35 border-r-0"
        role="toolbar"
        aria-label="Quick links"
      >
        <button
          type="button"
          onClick={() => {
            if (open && tab === 'posts') setOpen(false)
            else {
              setOpen(true)
              setTab('posts')
            }
            setPulsePosts(false)
          }}
          className={`relative flex flex-1 min-h-[3.25rem] items-center justify-center bg-eurogold-400 text-[#030a16] hover:bg-eurogold-300 transition-colors ${pulsePosts && !open ? 'animate-pulse' : ''}`}
          aria-label="Recent posts"
          aria-expanded={open && tab === 'posts'}
        >
          <i className="fas fa-newspaper text-base sm:text-lg" aria-hidden />
          <span className="absolute top-2 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-eurogold-400" aria-hidden />
        </button>
        <div className="h-px bg-[#030a16]/15 shrink-0" aria-hidden />
        <button
          type="button"
          onClick={() => {
            setOpen(true)
            setTab('contact')
            setPulsePosts(false)
          }}
          className="flex flex-1 min-h-[3.25rem] items-center justify-center bg-[#030a16] text-eurogold-400 hover:bg-eurogold-400/10 transition-colors"
          aria-label="Contact us"
          aria-expanded={open && tab === 'contact'}
        >
          <i className="fas fa-envelope text-base sm:text-lg" aria-hidden />
        </button>
      </div>

      {/* Sliding panel */}
      <div
        className={`fixed top-0 right-0 h-full z-9999 transition-transform duration-500 ease-in-out ${open ? 'translate-x-0' : 'translate-x-full'}`}
        style={{ width: 'min(100vw, 420px)' }}
      >
        <div className="h-full bg-[#030a16] border-l border-eurogold-400/20 shadow-[-20px_0_60px_-10px_rgba(212,168,67,0.15)] flex flex-col">
          {/* Tab header */}
          <div className="px-4 pt-4 pb-3 border-b border-eurogold-400/10 shrink-0 bg-eurogold-400/5">
            <div className="flex gap-2 p-1 rounded-2xl bg-black/25 border border-white/5">
              <button
                type="button"
                onClick={() => setTab('posts')}
                className={
                  tabBtn +
                  (tab === 'posts'
                    ? 'bg-eurogold-400 text-[#030a16] shadow-md'
                    : 'text-white/50 hover:text-white/80 hover:bg-white/5')
                }
              >
                <i className="fas fa-newspaper mr-1 opacity-80"></i> Recent Posts
              </button>
              <button
                type="button"
                onClick={() => setTab('contact')}
                className={
                  tabBtn +
                  (tab === 'contact'
                    ? 'bg-eurogold-400 text-[#030a16] shadow-md'
                    : 'text-white/50 hover:text-white/80 hover:bg-white/5')
                }
              >
                <i className="fas fa-envelope mr-1 opacity-80"></i> Contact Us
              </button>
            </div>
            <div className="flex justify-end mt-3">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-all"
                aria-label="Close panel"
              >
                <i className="fas fa-times text-sm"></i>
              </button>
            </div>
          </div>

          {tab === 'posts' && (
            <>
              <div className="px-5 py-3 border-b border-eurogold-400/10 flex items-center gap-3 shrink-0">
                <div className="w-9 h-9 rounded-xl bg-eurogold-400 flex items-center justify-center">
                  <i className="fas fa-newspaper text-[#030a16] text-sm"></i>
                </div>
                <div>
                  <h4 className="heading-font text-xs font-bold text-white uppercase tracking-wider">Latest updates</h4>
                  <p className="text-eurogold-400/60 text-[10px]">{posts.length} articles</p>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto">
                {posts.map((post, i) => (
                  <Link
                    key={i}
                    href={post.href}
                    onClick={() => setOpen(false)}
                    className="flex gap-4 px-5 py-4 border-b border-white/5 hover:bg-eurogold-400/5 transition-all duration-300 cursor-pointer group"
                  >
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-white/10 group-hover:border-eurogold-400/30 transition-colors">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="heading-font text-[8px] font-bold text-eurogold-400 uppercase tracking-wider px-2 py-0.5 rounded-full bg-eurogold-400/10 border border-eurogold-400/20">{post.tag}</span>
                        <span className="text-white/25 text-[9px]">{formatDate(post.date)}</span>
                      </div>
                      <p className="text-white/70 text-[13px] leading-snug group-hover:text-eurogold-400 transition-colors line-clamp-2">{post.title}</p>
                      <div className="flex items-center gap-1.5 mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="heading-font text-[8px] font-bold text-eurogold-400/60 uppercase tracking-wider">Read More</span>
                        <i className="fas fa-arrow-right text-eurogold-400/60 text-[7px]"></i>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="px-6 py-4 border-t border-eurogold-400/10 shrink-0 bg-eurogold-400/5">
                <p className="text-eurogold-400/40 text-[10px] heading-font uppercase tracking-wider text-center">Eurocert News &amp; Updates</p>
              </div>
            </>
          )}

          {tab === 'contact' && (
            <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-5">
              <div>
                <h4 className="heading-font text-[10px] text-eurogold-400 tracking-[0.35em] uppercase font-bold mb-2">Get in touch</h4>
                <p className="text-white/55 text-sm leading-relaxed">
                  Send a message — our team usually replies within one business day. For full details and FAQs, visit{' '}
                  <Link href="/contact" className="text-eurogold-400 hover:text-eurogold-300 underline underline-offset-2" onClick={() => setOpen(false)}>
                    the Contact page
                  </Link>
                  .
                </p>
              </div>
              <div className="space-y-3 text-sm text-white/70">
                <a href="tel:+917009007527" className="flex items-center gap-3 hover:text-eurogold-400 transition-colors">
                  <span className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-eurogold-400 shrink-0">
                    <i className="fas fa-phone-alt text-xs"></i>
                  </span>
                  <span className="font-semibold">+91-7009007527</span>
                </a>
                <a href="mailto:info@eurocert.in" className="flex items-center gap-3 hover:text-eurogold-400 transition-colors">
                  <span className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-eurogold-400 shrink-0">
                    <i className="fas fa-envelope text-xs"></i>
                  </span>
                  <span className="font-semibold break-all">info@eurocert.in</span>
                </a>
                <p className="flex items-start gap-3 pt-1">
                  <span className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-eurogold-400 shrink-0 mt-0.5">
                    <i className="fas fa-map-marker-alt text-xs"></i>
                  </span>
                  <span>Panchkula, Haryana, India</span>
                </p>
              </div>
              <ContactFormBlock source="Engagement Sidebar" compact />
            </div>
          )}
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-9998 bg-black/30 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          aria-hidden
        ></div>
      )}
    </>
  )
}
