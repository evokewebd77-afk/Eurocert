import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#030a16] text-white px-6">
      <h1 className="heading-font text-4xl font-bold mb-2">404</h1>
      <p className="text-white/60 text-sm mb-8 text-center">This page could not be found.</p>
      <Link
        href="/"
        className="heading-font text-eurogold-400 text-sm font-bold uppercase tracking-widest hover:text-white transition-colors"
      >
        Back to home
      </Link>
    </div>
  )
}
