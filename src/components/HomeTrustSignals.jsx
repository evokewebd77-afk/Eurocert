'use client'

import Link from 'next/link'
import { GMAIL_COMPOSE_URL } from '../constants/gmailComposeUrl'

/** Navy + gold only — matches Eurocert hero / WhyChooseUs */
const assurancePills = [
  { icon: 'fa-shield-alt', label: 'Independent CB' },
  { icon: 'fa-lock', label: 'Confidential audits' },
  { icon: 'fa-check-circle', label: 'Evidence-based' },
  { icon: 'fa-user-shield', label: 'Qualified auditors' },
  { icon: 'fa-file-signature', label: 'Traceable records' },
  { icon: 'fa-balance-scale', label: 'Impartial process' },
]

const stats = [
  { value: '25+', label: 'Years', hint: 'Global certification network', icon: 'fa-history' },
  { value: '14+', label: 'Countries', hint: 'Audits & support', icon: 'fa-globe' },
  { value: '100%', label: 'Independent', hint: 'Third-party body', icon: 'fa-shield-alt' },
  { value: 'Multi', label: 'Schemes', hint: 'CE • ISO • Food • Social', icon: 'fa-layer-group' },
]

const sectors = [
  { icon: 'fa-utensils', title: 'Food & beverage', href: '/food-certification', desc: 'FSSC, HACCP, GFSI-aligned schemes' },
  { icon: 'fa-tshirt', title: 'Apparel & textiles', href: '/social-audits', desc: 'SMETA, WRAP, social compliance' },
  { icon: 'fa-cogs', title: 'Engineering', href: '/ce-certification', desc: 'CE marking, machinery' },
  { icon: 'fa-hard-hat', title: 'Construction', href: '/construction-products', desc: 'CPR, DoP, standards' },
  { icon: 'fa-flask', title: 'Chemicals & pharma', href: '/management-systems', desc: 'ISO, GMP, safety' },
  { icon: 'fa-car', title: 'Automotive supply', href: '/ce-certification', desc: 'Product compliance' },
  { icon: 'fa-box', title: 'Packaging', href: '/ce-certification', desc: 'Safety & traceability' },
  { icon: 'fa-laptop-code', title: 'Technology', href: '/management-system/iso-27001', desc: 'ISO 27001, risk' },
]

const caseStudies = [
  {
    tag: 'CE marking',
    title: 'Machinery exporter — EU market entry',
    bullets: ['Technical file alignment', 'Conformity route clarified', 'Retail-ready documentation'],
    href: '/ce-certification',
    cta: 'CE services',
  },
  {
    tag: 'Food safety',
    title: 'Multi-site processor — FSSC 22000',
    bullets: ['Gap-to-cert roadmap', 'PRP & culture uplift', 'Retailer-ready programme'],
    href: '/food-certification',
    cta: 'Food certification',
  },
  {
    tag: 'Ethical trade',
    title: 'Apparel supplier — SMETA readiness',
    bullets: ['2- & 4-pillar prep', 'CAPR discipline', 'Repeatable audits'],
    href: '/social-audits',
    cta: 'Social audits',
  },
]

const proofPoints = [
  {
    icon: 'fa-certificate',
    title: 'Accredited scope',
    text: 'Defined accreditation and scheme rules — transparent scope for what we deliver.',
    href: '/accreditations',
    linkLabel: 'Accreditations',
  },
  {
    icon: 'fa-users-cog',
    title: 'Expert auditors',
    text: 'Sector depth across systems, products, food safety, and social accountability.',
    href: '/about',
    linkLabel: 'About us',
  },
  {
    icon: 'fa-clipboard-check',
    title: 'Clear evidence trail',
    text: 'Planning, sampling, and reporting your stakeholders can rely on.',
    href: '/certified-clients',
    linkLabel: 'Certified clients',
  },
]

const trustChecklist = [
  'No conflict of interest in certification decisions',
  'Documented audit trails and controlled records',
  'Responsive technical support through the cycle',
]

/** Central trust mark — shield + check, navy & gold */
function TrustSeal({ className = '' }) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="relative mb-4">
        <div
          className="absolute inset-0 rounded-full bg-eurogold-400/25 blur-2xl scale-125 pointer-events-none"
          aria-hidden
        />
        <div className="relative flex h-[5.5rem] w-[5.5rem] md:h-28 md:w-28 items-center justify-center rounded-full border-[3px] border-eurogold-400 bg-linear-to-b from-[#0c1830] to-[#030a16] shadow-[0_0_0_1px_rgba(212,168,67,0.2),0_20px_50px_-12px_rgba(3,10,22,0.6)]">
          <i className="fas fa-shield-alt text-eurogold-400 text-[2.35rem] md:text-[2.75rem] drop-shadow-[0_0_12px_rgba(212,168,67,0.35)]" aria-hidden />
        </div>
        <span
          className="absolute -bottom-0.5 -right-0.5 flex h-9 w-9 items-center justify-center rounded-full bg-eurogold-400 text-[#030a16] shadow-lg border-2 border-[#030a16]"
          aria-hidden
        >
          <i className="fas fa-check text-sm font-bold" />
        </span>
      </div>
      <p className="heading-font text-[10px] font-bold uppercase tracking-[0.35em] text-euro-600">Trusted</p>
      <p className="text-[11px] text-slate-500 mt-1 max-w-[200px] text-center leading-snug">
        Independent third-party certification &amp; audits
      </p>
    </div>
  )
}

export default function HomeTrustSignals() {
  return (
    <section className="relative pt-14 lg:pt-20 pb-6 lg:pb-8 overflow-hidden border-t border-euro-200/40">
      {/* Brand-tinted light base */}
      <div className="absolute inset-0 bg-linear-to-b from-euro-50 via-white to-[#f0f2f8]" />
      <div
        className="absolute inset-0 opacity-[0.12] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at center, rgba(10, 36, 99, 0.35) 1px, transparent 1px)`,
          backgroundSize: '22px 22px',
        }}
      />
      <div className="absolute -top-20 right-0 w-[min(100%,480px)] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(212,168,67,0.12)_0%,transparent_65%)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(10,36,99,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Assurance ribbon — navy icons on gold-tint chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-10 lg:mb-12">
          {assurancePills.map((p) => (
            <div
              key={p.label}
              className="inline-flex items-center gap-2 rounded-full border border-euro-200/60 bg-white/95 px-3 py-2 shadow-sm shadow-euro-900/5"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#030a16] text-eurogold-400 shadow-inner">
                <i className={`fas ${p.icon} text-xs`} aria-hidden />
              </span>
              <span className="heading-font text-[10px] font-bold uppercase tracking-wider text-euro-800">{p.label}</span>
            </div>
          ))}
        </div>

        {/* Trust seal + headline */}
        <div className="grid lg:grid-cols-[auto_1fr] gap-10 lg:gap-14 items-center max-w-5xl mx-auto mb-14 lg:mb-16">
          <TrustSeal className="lg:pl-4" />
          <div className="text-center lg:text-left">
            <div className="inline-flex lg:flex items-center gap-2 rounded-full border border-eurogold-400/40 bg-[#030a16] px-4 py-1.5 mb-5 mx-auto lg:mx-0">
              <i className="fas fa-award text-eurogold-400 text-xs" aria-hidden />
              <span className="heading-font text-[10px] font-bold uppercase tracking-[0.28em] text-eurogold-400/95">
                Trust &amp; proof
              </span>
            </div>
            <h2 className="heading-font text-3xl md:text-4xl lg:text-[2.5rem] font-bold text-[#030a16] tracking-tight mb-4 leading-tight">
              Confidence backed by{' '}
              <span className="text-eurogold-500">independent</span>{' '}
              <span className="text-euro-600">certification</span>
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
              Sectors we serve, outcomes we drive, and the assurance signals your buyers expect — aligned with our independent,
              third-party certification ethos.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-16 lg:mb-20">
          {stats.map((s) => (
            <div
              key={s.label}
              className="home-trust-card-hover relative rounded-2xl border border-euro-100 bg-white p-5 md:p-6 overflow-hidden group shadow-sm"
            >
              <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-eurogold-400/10 blur-2xl group-hover:bg-eurogold-400/15 transition-colors" />
              <div className="relative mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#030a16] text-eurogold-400 shadow-md">
                <i className={`fas ${s.icon} text-base`} aria-hidden />
              </div>
              <p className="heading-font text-3xl md:text-4xl font-bold text-euro-600 mb-0.5">{s.value}</p>
              <p className="heading-font text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">{s.label}</p>
              <p className="text-slate-400 text-[11px] leading-snug">{s.hint}</p>
            </div>
          ))}
        </div>

        {/* Sectors — uniform navy + gold */}
        <div className="mb-16 lg:mb-20">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-8">
            <div>
              <h3 className="heading-font text-2xl md:text-3xl font-bold text-[#030a16] tracking-tight">Sectors we support</h3>
              <p className="text-slate-600 text-sm mt-2 max-w-xl">
                From food to engineering — the same rigorous, impartial approach across industries.
              </p>
            </div>
            <Link
              href="/ce-certification"
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#030a16] px-5 py-2.5 heading-font text-[10px] font-bold uppercase tracking-widest text-eurogold-400 border border-eurogold-400/30 hover:bg-euro-900 transition-colors shadow-lg shadow-[#030a16]/20"
            >
              All services <i className="fas fa-arrow-right text-[9px]" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {sectors.map((sec) => (
              <Link
                key={sec.title}
                href={sec.href}
                className="group relative rounded-2xl border border-euro-100 bg-white p-5 shadow-sm home-trust-card-hover overflow-hidden"
              >
                <div className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-eurogold-400 via-eurogold-500 to-euro-600 opacity-90 group-hover:h-1 transition-all" />
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#030a16] text-eurogold-400 shadow-md group-hover:bg-euro-600 transition-colors">
                  <i className={`fas ${sec.icon} text-sm`} />
                </div>
                <h4 className="heading-font text-sm font-bold text-[#030a16] mb-1">{sec.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed">{sec.desc}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-euro-600 opacity-0 group-hover:opacity-100 transition-opacity heading-font">
                  Explore <i className="fas fa-chevron-right text-[8px]" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Outcomes — navy accent bar, gold checks */}
        <div className="mb-16 lg:mb-20">
          <h3 className="heading-font text-2xl md:text-3xl font-bold text-[#030a16] text-center mb-2">Outcomes that resonate</h3>
          <p className="text-slate-600 text-sm text-center max-w-2xl mx-auto mb-10">
            Anonymised snapshots — timing depends on your sites, standards, and readiness.
          </p>
          <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
            {caseStudies.map((c) => (
              <article
                key={c.title}
                className="relative flex flex-col rounded-2xl border border-euro-100 bg-white p-6 md:p-7 shadow-sm home-trust-card-hover overflow-hidden"
              >
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-linear-to-b from-eurogold-400 to-euro-600" />
                <span className="inline-flex self-start rounded-full border border-eurogold-400/35 bg-[#030a16] px-3 py-1 heading-font text-[9px] font-bold uppercase tracking-widest text-eurogold-400 mb-4 ml-2">
                  {c.tag}
                </span>
                <h4 className="heading-font text-lg font-bold text-[#030a16] mb-4 leading-snug pl-3">{c.title}</h4>
                <ul className="space-y-2.5 flex-1 pl-3 mb-6">
                  {c.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-eurogold-400/20 text-euro-600 border border-eurogold-400/40">
                        <i className="fas fa-check text-[9px]" aria-hidden />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
                <Link
                  href={c.href}
                  className="inline-flex items-center gap-2 pl-3 heading-font text-[10px] font-bold uppercase tracking-[0.2em] text-euro-600 hover:text-euro-800"
                >
                  {c.cta} <i className="fas fa-arrow-right text-[9px]" />
                </Link>
              </article>
            ))}
          </div>
        </div>

        {/* Proof + checklist */}
        <div className="rounded-[2rem] border border-euro-200/80 bg-linear-to-br from-white to-euro-50/50 p-8 md:p-12 lg:p-14 shadow-[0_24px_80px_-20px_rgba(3,10,22,0.12)]">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <h3 className="heading-font text-xl md:text-2xl font-bold text-[#030a16] mb-8 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#030a16] text-eurogold-400 shadow-lg border border-eurogold-400/20">
                  <i className="fas fa-handshake text-lg" aria-hidden />
                </span>
                Why teams trust our process
              </h3>
              <div className="space-y-4">
                {proofPoints.map((p) => (
                  <div
                    key={p.title}
                    className="flex gap-4 rounded-2xl p-4 border border-euro-100 bg-white/90 shadow-sm hover:border-eurogold-400/25 transition-colors"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#030a16] text-eurogold-400">
                      <i className={`fas ${p.icon} text-lg`} />
                    </div>
                    <div>
                      <h4 className="heading-font text-sm font-bold text-[#030a16] mb-1">{p.title}</h4>
                      <p className="text-slate-600 text-sm leading-relaxed mb-3">{p.text}</p>
                      <Link
                        href={p.href}
                        className="heading-font text-[10px] font-bold uppercase tracking-widest text-euro-600 hover:text-euro-800 inline-flex items-center gap-1"
                      >
                        {p.linkLabel} <i className="fas fa-external-link-alt text-[8px]" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-[#030a16] p-8 md:p-10 text-white relative overflow-hidden border border-eurogold-400/20">
              <div
                className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,168,67,0.12)_0%,transparent_55%)] pointer-events-none"
                aria-hidden
              />
              <div className="relative z-10 flex items-start gap-4 mb-6">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-eurogold-400/50 bg-eurogold-400/10">
                  <i className="fas fa-shield-alt text-eurogold-400 text-2xl" aria-hidden />
                </div>
                <div>
                  <span className="heading-font text-[10px] font-bold uppercase tracking-[0.3em] text-eurogold-400">Trust standard</span>
                  <p className="text-white font-medium text-lg leading-snug mt-1">What a credible partner should deliver</p>
                </div>
              </div>
              <ul className="relative z-10 space-y-4">
                {trustChecklist.map((line) => (
                  <li key={line} className="flex items-center gap-3 text-sm text-white/85">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-eurogold-400/15 text-eurogold-400 border border-eurogold-400/35">
                      <i className="fas fa-check text-xs" aria-hidden />
                    </span>
                    {line}
                  </li>
                ))}
              </ul>
              <div className="relative z-10 mt-10 flex flex-wrap gap-3">
                <a
                  href={GMAIL_COMPOSE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 inline-flex cursor-pointer items-center justify-center rounded-full bg-eurogold-400 px-6 py-3 heading-font text-[10px] font-bold uppercase tracking-widest text-[#030a16] hover:bg-eurogold-300 transition-all duration-300 shadow-lg shadow-black/30 hover:shadow-[0_0_28px_rgba(212,168,67,0.55)] hover:scale-[1.02] active:scale-[0.98]"
                  aria-label="Compose email in Gmail to info@eurocert.in"
                >
                  Talk to us
                </a>
                <Link
                  href="/certified-clients"
                  className="relative z-10 inline-flex cursor-pointer items-center justify-center rounded-full border-2 border-eurogold-400/50 px-6 py-3 heading-font text-[10px] font-bold uppercase tracking-widest text-eurogold-400 transition-all duration-300 shadow-[0_0_18px_rgba(212,168,67,0.12)] hover:shadow-[0_0_32px_rgba(212,168,67,0.45)] hover:border-eurogold-400 hover:bg-eurogold-400/10 hover:text-eurogold-300 hover:scale-[1.02] active:scale-[0.98]"
                >
                  Client proof
                </Link>
              </div>
            </div>
          </div>
        </div>

      </div>
  </section>
  )
}
