'use client'

/**
 * Update `linkedin` URLs and optional `image` paths when you have real profiles / photos.
 * `image`: e.g. '/team/anil-mehta.jpg' — leave null to show initials placeholder.
 */
export const EUROCERT_EXPERTS = [
  {
    name: 'Anil Mehta',
    role: 'Principal Auditor & Technical Director',
    focus: 'ISO management systems, CE marking, and multi-sector technical compliance.',
    linkedin: 'https://www.linkedin.com/',
    image: null,
  },
  {
    name: 'Neha Kapoor',
    role: 'Lead Auditor — Food & Sustainability',
    focus: 'Food safety schemes, social compliance, and supply-chain assurance programmes.',
    linkedin: 'https://www.linkedin.com/',
    image: null,
  },
  {
    name: 'David Petrou',
    role: 'Senior Technical Expert — Product Compliance',
    focus: 'EU product regulations, machinery, construction products, and market access.',
    linkedin: 'https://www.linkedin.com/',
    image: null,
  },
]

function getInitials(name) {
  return name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

/**
 * @param {'light' | 'dark' | 'embedded'} variant
 * @param {typeof EUROCERT_EXPERTS} experts
 */
export default function MeetOurExperts({ variant = 'light', experts = EUROCERT_EXPERTS, className = '' }) {
  const isDark = variant === 'dark'
  const isEmbedded = variant === 'embedded'

  const shell = isEmbedded
    ? 'rounded-2xl border border-slate-100 bg-linear-to-br from-[#f8fafc] via-white to-euro-50/30 p-8 md:p-10 shadow-sm'
    : isDark
      ? 'bg-[#030a16] relative overflow-hidden py-14 lg:py-18'
      : 'bg-linear-to-b from-white via-[#f8fafc] to-white py-14 lg:py-18'

  return (
    <section
      id="meet-our-experts"
      className={`${shell} ${className}`.trim()}
      aria-labelledby="meet-our-experts-heading"
    >
      {isDark && (
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,168,67,0.08)_0%,transparent_55%)]"
          aria-hidden
        />
      )}
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
          <h4
            className={`heading-font text-[11px] tracking-[0.5em] uppercase mb-3 font-bold ${
              isDark ? 'text-eurogold-400' : 'text-euro-600'
            }`}
          >
            Our People
          </h4>
          <h2
            id="meet-our-experts-heading"
            className={`heading-font text-3xl md:text-4xl font-bold tracking-tight mb-4 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            Meet Our <span className={isDark ? 'text-eurogold-400' : 'text-euro-600'}>Experts</span>
          </h2>
          <p className={`text-sm md:text-base leading-relaxed ${isDark ? 'text-white/55' : 'text-slate-500'}`}>
            Experienced auditors and technical specialists who guide your certification journey with clarity,
            rigour, and practical support—backed by Eurocert&apos;s global network.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {experts.map((expert) => (
            <article
              key={expert.name}
              className={`group rounded-2xl border p-6 md:p-7 text-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl ${
                isDark
                  ? 'border-white/10 bg-white/5 hover:border-eurogold-400/25 hover:bg-white/8'
                  : 'border-slate-100 bg-white hover:border-euro-200 shadow-md shadow-slate-200/40'
              }`}
            >
              <div className="flex justify-center mb-5">
                <div
                  className={`relative w-28 h-28 rounded-full overflow-hidden ring-2 ring-offset-4 ${
                    isDark ? 'ring-eurogold-400/30 ring-offset-[#0a1424]' : 'ring-euro-100 ring-offset-white'
                  }`}
                >
                  {expert.image ? (
                    <img src={expert.image} alt={expert.name} className="w-full h-full object-cover" />
                  ) : (
                    <div
                      className={`w-full h-full flex items-center justify-center heading-font text-xl font-bold ${
                        isDark
                          ? 'bg-eurogold-400/15 text-eurogold-400'
                          : 'bg-euro-50 text-euro-600'
                      }`}
                      aria-hidden
                    >
                      {getInitials(expert.name)}
                    </div>
                  )}
                </div>
              </div>
              <h3 className={`heading-font font-bold text-lg mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {expert.name}
              </h3>
              <p
                className={`heading-font text-[10px] font-bold uppercase tracking-[0.2em] mb-3 ${
                  isDark ? 'text-eurogold-400/90' : 'text-euro-600'
                }`}
              >
                {expert.role}
              </p>
              <p className={`text-sm leading-relaxed mb-5 ${isDark ? 'text-white/50' : 'text-slate-500'}`}>
                {expert.focus}
              </p>
              <a
                href={expert.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 heading-font text-[10px] font-bold uppercase tracking-[0.2em] rounded-full px-5 py-2.5 transition-all ${
                  isDark
                    ? 'text-[#0a1628] bg-eurogold-400 hover:bg-eurogold-300'
                    : 'text-white bg-[#0A66C2] hover:bg-[#095195]'
                }`}
              >
                <i className="fab fa-linkedin text-sm" aria-hidden />
                LinkedIn profile
              </a>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}
