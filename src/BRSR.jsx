'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
const benefits = [
  { icon: 'fa-chart-line', title: 'Enhanced Business Value', desc: 'BRSR reporting strengthens your organization’s value proposition by demonstrating commitment to sustainable and responsible business practices.' },
  { icon: 'fa-coins', title: 'Access to Capital Investment', desc: 'Clear ESG disclosures can improve confidence among ESG-conscious investors, lenders, and financial stakeholders.' },
  { icon: 'fa-shield-alt', title: 'Lowered Risk', desc: 'BRSR helps identify and manage risk across operations, subsidiaries, supply chains, and investment portfolios.' },
  { icon: 'fa-landmark', title: 'Enhanced Corporate Governance', desc: 'Structured reporting improves oversight, accountability, policy maturity, and decision-making at leadership level.' },
  { icon: 'fa-users', title: 'Talent & Investor Confidence', desc: 'A strong sustainability narrative supports employer branding, stakeholder confidence, and long-term market trust.' }
]

const mandatoryVerification = [
  { icon: 'fa-bolt', text: 'Electricity consumption, water usage, and air emissions' },
  { icon: 'fa-user-shield', text: 'Human rights commitments, minimum and fair wages' },
  { icon: 'fa-baby-carriage', text: 'Parental benefits and employee accessibility' },
  { icon: 'fa-balance-scale', text: 'Anti-corruption, anti-bribery, and conflict-of-interest policies' }
]

const eurocertBenefits = [
  { icon: 'fa-leaf', text: 'Support for green-credit-related disclosures and underlying evidence, where relevant to engagement scope.' },
  { icon: 'fa-globe-europe', text: 'BRSR verification can be aligned with recognized ESG frameworks such as TCFD, GRI, or CDP based on client need.' },
  { icon: 'fa-gavel', text: 'Experienced review approach by qualified professionals with relevant ESG, audit, compliance, and governance experience.' }
]

const verificationServices = [
  { icon: 'fa-clipboard-check', title: 'Essential & Leadership Indicators', desc: 'Verification support for mandatory Essential Indicator (EI) disclosures and voluntary Leadership Indicator (LI) disclosures.' },
  { icon: 'fa-star', title: 'Scores and Structured Outputs', desc: 'Verification support for Transition/Parivartan Score, Combined Score, Core Transition/Parivartan Score, and Core Combined Score.' }
]

const assessmentAreas = [
  { icon: 'fa-file-alt', title: 'A — General Disclosures', desc: 'Comprehensive verification of general organizational disclosures and reporting.' },
  { icon: 'fa-sitemap', title: 'B — Management & Process Disclosures', desc: 'Including Leadership & Governance frameworks and management processes.' },
  { icon: 'fa-user-check', title: 'C — Individual Verification', desc: 'Detailed verification across specific ESG parameters and indicators.' }
]

const individualVerificationItems = [
  { icon: 'fa-handshake', text: 'Ethics, Transparency and Accountability' },
  { icon: 'fa-ban', text: 'Anti-corruption or anti-bribery, Conflict of Interest' },
  { icon: 'fa-recycle', text: 'Sustainability and Extended Producer Responsibility' },
  { icon: 'fa-hard-hat', text: 'Health & Safety management' },
  { icon: 'fa-fist-raised', text: 'Human Rights' },
  { icon: 'fa-bolt', text: 'Energy, water Consumption' },
  { icon: 'fa-smog', text: 'Emissions: Air including Scope 1, 2 & 3' },
  { icon: 'fa-trash-alt', text: 'Waste Management' },
  { icon: 'fa-seedling', text: 'Social &/or Environmental Impact Assessment' }
]

const relatedServices = [
  { title: 'ISO 14064', subtitle: 'GHG Quantification & Verification', image: '/s2.png', link: '/management-system/iso-14064' },
  { title: 'Carbon Footprint', subtitle: 'GHG Assessment Services', image: '/s3.png', link: '/sustainability/carbon-footprint' },
  { title: 'Sustainability Certifications', subtitle: 'Environmental Certifications', image: '/h4.png', link: '/sustainability/certifications' }
]

const faqs = [
  {
    q: 'What is the scope of BRSR?',
    a: 'BRSR is SEBI’s sustainability reporting framework for listed entities. It is mandatory for the top 1,000 listed entities, while BRSR Core applies in phases.'
  },
  {
    q: 'What is the difference between BRSR and BRSR Core?',
    a: 'BRSR is the broader sustainability reporting framework. BRSR Core is a defined set of key ESG indicators with phased assurance/assessment applicability for larger listed entities.'
  },
  {
    q: 'Is value-chain ESG disclosure mandatory right now?',
    a: 'As per current SEBI position, value-chain ESG disclosure for the top 250 listed entities is voluntary from FY 2025–26, and related assessment/assurance is also voluntary at present.'
  },
  {
    q: 'Which value-chain partners are generally considered in scope?',
    a: 'Generally, top upstream and downstream partners accounting for 2% or more of purchases or sales by value, with flexibility to cap disclosure coverage up to 75% of purchases and sales respectively.'
  },
  {
    q: 'Do you provide gap assessment before verification?',
    a: 'Yes. We can conduct a preliminary gap assessment to review disclosure maturity, data availability, internal controls, and evidence readiness before formal engagement.'
  },
  {
    q: 'How can we get a customized quote?',
    a: 'A customized quote depends on entity size, reporting boundary, sites, value-chain complexity, selected indicators, and timeline. Submit your scope through the contact form for a tailored proposal.'
  }
]

export default function BRSR() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <div>
      <TopBar />
      <Navbar />

      {/* Hero - Dark */}
      <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden bg-[#030a16]">
        <div className="absolute inset-0 z-0">
          <img src="/bb1.png" className="w-full h-full object-cover opacity-30" alt="BRSR Reporting" />
          <div className="absolute inset-0 bg-linear-to-b from-[#030a16]/70 via-[#030a16]/40 to-[#030a16]"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center py-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-eurogold-400/30 bg-eurogold-400/5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-eurogold-400 animate-pulse"></span>
            <span className="heading-font text-[10px] text-eurogold-400 tracking-[0.3em] uppercase font-bold">ESG Disclosure, Verification & Sustainability Reporting</span>
          </div>
          <h1 className="heading-font text-4xl sm:text-6xl md:text-7xl font-bold text-white mb-3 tracking-tight" style={{ textShadow: '0 0 30px rgba(212,168,67,0.3)' }}>
            BRSR <span className="text-eurogold-400">Verification Services</span>
          </h1>
          <p className="text-white/50 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Raise the bar for ESG disclosures in India with support for BRSR, BRSR Core, and selected ESG disclosure requirements.
          </p>
        </div>
      </section>

      {/* What is BRSR - Light */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-10 items-start">
            <div className="lg:col-span-3 space-y-6">
              <div>
                <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">Standard Overview</h4>
                <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                  What is <span className="text-euro-600">BRSR?</span>
                </h2>
              </div>
              <p className="text-slate-500 text-[15px] leading-relaxed">
                Business Responsibility and Sustainability Reporting (BRSR) is India&apos;s structured ESG disclosure framework for listed entities. It helps organizations report environmental, social, and governance performance in an investor-relevant format.
              </p>
              <p className="text-slate-500 text-[15px] leading-relaxed">
                BRSR is mandatory for the top 1,000 listed entities, with BRSR Core expanding through a phased glide path. It supports stronger transparency, governance accountability, and data-backed sustainability communication.
              </p>
            </div>
            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden shadow-xl border border-slate-100 h-[320px] md:h-[400px] group">
              <img src="/bb1.png" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Business Responsibility and Sustainability Reporting" />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/20 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro + What Is - Light */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-10 items-start">
            <div className="lg:col-span-3 space-y-6">
              <div>
                <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">Business Responsibility and Sustainability Report</h4>
                <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                  Support Your <span className="text-euro-600">BRSR Journey</span>
                </h2>
              </div>
              <p className="text-slate-500 text-[15px] leading-relaxed">
                For listed entities, BRSR is now a critical reporting framework that helps communicate environmental, social, and governance performance in a structured and investor-relevant format.
              </p>
              <p className="text-slate-500 text-[15px] leading-relaxed">
                BRSR is mandatory for the top 1,000 listed entities from FY 2022–23. BRSR Core follows a glide path from top 150 entities in FY 2023–24 to top 1,000 by FY 2026–27.
              </p>
              <div className="p-6 rounded-2xl border border-euro-100 bg-euro-50/40">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-euro-600 flex items-center justify-center">
                    <i className="fas fa-question-circle text-white text-xs"></i>
                  </div>
                  <h4 className="heading-font text-[11px] text-euro-600 font-bold uppercase tracking-widest">Why You Need BRSR</h4>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed mb-3">
                  SEBI has put in place a phased BRSR Core framework for larger listed entities: top 150 (FY 2023–24), top 250 (FY 2024–25), top 500 (FY 2025–26), and top 1,000 (FY 2026–27).
                </p>
                <p className="text-slate-500 text-sm leading-relaxed mb-3">
                  Value-chain ESG disclosures for top 250 listed entities are currently voluntary from FY 2025–26, and any related assessment or assurance is also voluntary unless SEBI updates the framework.
                </p>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Practical takeaway: even where legal applicability is phased or voluntary, organizations increasingly need reliable ESG data, stronger controls, and better evidence trails.
                </p>
              </div>
            </div>
            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden shadow-xl border border-slate-100 bg-white p-2 min-h-[320px] md:min-h-[400px] group flex items-center justify-center">
              <img src="/bsr-b.png" className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105" alt="Circular infographic showing BRSR themes across environmental, social, governance, workforce, and CSR topics" />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/20 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits of BRSR - Soft BG */}
      <section className="py-14 lg:py-18 bg-[#f8fafc]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-10">
            <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">What Most People Know</h4>
            <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              The Benefits of <span className="text-euro-600">BRSR Reporting</span>
            </h2>
          </div>
          <div className="max-w-6xl mx-auto mb-8 rounded-2xl overflow-hidden border border-slate-100 shadow-sm bg-white p-2">
            <img src="/bsr-a.png" className="w-full h-auto object-contain" alt="Infographic showing benefits of BRSR reporting grouped into operational, reputational, and financial gains" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {benefits.map((b, i) => (
              <div key={i} className="p-6 bg-white rounded-2xl border border-slate-100 hover:border-euro-200 hover:shadow-lg transition-all duration-300 group text-center">
                <div className="w-12 h-12 rounded-xl bg-euro-50 flex items-center justify-center text-euro-600 mb-4 mx-auto group-hover:bg-euro-600 group-hover:text-white transition-all duration-300">
                  <i className={`fas ${b.icon} text-lg`}></i>
                </div>
                <h4 className="heading-font text-[11px] font-bold uppercase tracking-widest text-slate-900 mb-2">{b.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why it matters + Mandatory Verification + Eurocert Benefits - Light */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto mb-10 p-7 rounded-2xl border border-slate-100 bg-[#f8fafc]">
            <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">BRSR Reporting: Why It Matters</h4>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              BRSR is no longer just a disclosure exercise. It is a business discipline linking sustainability performance with governance quality, risk visibility, investor communication, and operational accountability.
            </p>
            <ul className="space-y-2 text-slate-500 text-sm">
              <li>• What are we measuring?</li>
              <li>• What evidence supports the numbers?</li>
              <li>• Are disclosures consistent across the reporting boundary?</li>
              <li>• Can data withstand third-party review?</li>
            </ul>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {/* Mandatory Verification */}
            <div>
              <div className="mb-6">
                <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">Mandatory Verification</h4>
                <h3 className="heading-font text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
                  Mandatory <span className="text-euro-600">Verification</span>
                </h3>
                <p className="text-slate-400 text-xs mt-1 italic">*Indicative, not exhaustive</p>
              </div>
              <div className="space-y-4">
                {mandatoryVerification.map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-5 rounded-2xl border border-slate-100 bg-[#f8fafc] hover:border-euro-200 transition-all duration-300">
                    <div className="w-10 h-10 rounded-xl bg-euro-50 flex items-center justify-center text-euro-600 shrink-0">
                      <i className={`fas ${item.icon} text-sm`}></i>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed pt-2">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits of BRSR verification from Eurocert */}
            <div>
              <div className="mb-6">
                <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">Eurocert Advantage</h4>
                <h3 className="heading-font text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
                  Benefits of BRSR Verification <span className="text-euro-600">from Eurocert SA</span>
                </h3>
              </div>
              <div className="space-y-4">
                {eurocertBenefits.map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-5 rounded-2xl border border-slate-100 bg-[#f8fafc] hover:border-euro-200 transition-all duration-300">
                    <div className="w-10 h-10 rounded-xl bg-euro-50 flex items-center justify-center text-euro-600 shrink-0">
                      <i className={`fas ${item.icon} text-sm`}></i>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed pt-2">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How Eurocert SA Assist - Dark */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[#030a16]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,168,67,0.06)_0%,transparent_60%)]"></div>
        <div className="relative z-10 py-14 lg:py-18">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-10">
                <h4 className="heading-font text-[11px] text-eurogold-400 tracking-[0.5em] uppercase mb-2 font-bold">Our Approach</h4>
                <h3 className="heading-font text-3xl md:text-4xl font-bold text-white tracking-tight">
                  How Eurocert SA <span className="text-eurogold-400">Assist & Work</span>
                </h3>
              </div>

              {/* Core Verification Services */}
              <div className="grid lg:grid-cols-2 gap-6 mb-8">
                {verificationServices.map((s, i) => (
                  <div key={i} className="p-8 rounded-2xl border border-white/5 bg-white/2 hover:border-eurogold-400/20 transition-all duration-300">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-eurogold-400/10 flex items-center justify-center">
                        <i className={`fas ${s.icon} text-eurogold-400 text-sm`}></i>
                      </div>
                      <h4 className="heading-font text-white font-bold text-sm uppercase tracking-widest">{s.title}</h4>
                    </div>
                    <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>

              {/* Assessment & Verification Areas */}
              <div className="mb-6">
                <p className="text-center text-white/60 text-sm mb-6">In addition, Eurocert SA is competent to assess and verify your:</p>
              </div>
              <div className="grid lg:grid-cols-3 gap-5 mb-8">
                {assessmentAreas.map((a, i) => (
                  <div key={i} className="p-6 rounded-2xl border border-white/5 bg-white/2 hover:border-eurogold-400/20 transition-all duration-300 text-center">
                    <div className="w-12 h-12 rounded-xl bg-eurogold-400/10 flex items-center justify-center mx-auto mb-4">
                      <i className={`fas ${a.icon} text-eurogold-400 text-base`}></i>
                    </div>
                    <h4 className="heading-font text-white font-bold text-[11px] uppercase tracking-widest mb-2">{a.title}</h4>
                    <p className="text-white/45 text-sm leading-relaxed">{a.desc}</p>
                  </div>
                ))}
              </div>

              {/* Individual Verification Items */}
              <div className="p-8 rounded-2xl border border-white/5 bg-white/2">
                <h4 className="heading-font text-eurogold-400 font-bold text-[11px] uppercase tracking-widest mb-6 text-center">Individual Verification Scope</h4>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {individualVerificationItems.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-white/5 hover:border-eurogold-400/20 transition-all">
                      <div className="w-8 h-8 rounded-lg bg-eurogold-400/10 flex items-center justify-center shrink-0">
                        <i className={`fas ${item.icon} text-eurogold-400 text-xs`}></i>
                      </div>
                      <span className="text-white/60 text-sm">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Eurocert SA banner */}
              <div className="p-5 mt-8 rounded-xl border border-eurogold-400/20 bg-eurogold-400/5 text-center">
                <p className="text-white/60 text-sm leading-relaxed">
                  <span className="text-eurogold-400 font-bold">We are offering above services on behalf of Eurocert S.A</span> — a Pan-European Certification body operating from Athens with global reach.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="p-5 rounded-xl border border-eurogold-400/20 bg-eurogold-400/5 text-center">
                  <span className="heading-font text-eurogold-400 font-bold text-3xl block mb-1 leading-none">14+</span>
                  <span className="text-[9px] font-bold text-white/50 uppercase tracking-[0.2em] heading-font">Countries</span>
                </div>
                <div className="p-5 rounded-xl border border-eurogold-400/20 bg-eurogold-400/5 text-center">
                  <span className="heading-font text-eurogold-400 font-bold text-3xl block mb-1 leading-none">25+</span>
                  <span className="text-[9px] font-bold text-white/50 uppercase tracking-[0.2em] heading-font">Years Experience</span>
                </div>
                <div className="p-5 rounded-xl border border-eurogold-400/20 bg-eurogold-400/5 text-center">
                  <span className="heading-font text-eurogold-400 font-bold text-3xl block mb-1 leading-none">100%</span>
                  <span className="text-[9px] font-bold text-white/50 uppercase tracking-[0.2em] heading-font">Success Rate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ - 6 Items */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">Technical FAQ</h4>
              <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="rounded-2xl border border-slate-100 bg-[#f8fafc] overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-euro-600 flex items-center justify-center shrink-0">
                        <i className="fas fa-question text-white text-xs"></i>
                      </div>
                      <h4 className="heading-font text-[12px] font-bold uppercase tracking-widest text-slate-900">{faq.q}</h4>
                    </div>
                    <i className={`fas fa-chevron-down text-euro-600 text-xs transition-transform duration-300 shrink-0 ${openFaq === i ? 'rotate-180' : ''}`}></i>
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-5 pt-0">
                      <p className="text-slate-500 text-sm leading-relaxed pl-11">{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Services - Soft BG */}
      <section className="py-14 lg:py-18 bg-[#f8fafc]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-8">
            <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">Explore More</h4>
            <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">Related Certifications</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {relatedServices.map((s, i) => (
              <Link key={i} href={s.link} className="group relative h-[280px] rounded-2xl overflow-hidden border border-slate-200 hover:border-euro-300 shadow-md hover:shadow-xl transition-all duration-500">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url('${s.image}')` }} />
                <div className="absolute inset-0 bg-linear-to-t from-[#030a16]/80 via-[#030a16]/20 to-transparent"></div>
                <div className="absolute bottom-5 left-5 right-5 z-20">
                  <h4 className="text-white text-sm heading-font font-bold uppercase tracking-widest mb-1">{s.title}</h4>
                  <span className="text-[9px] font-bold uppercase text-eurogold-400 tracking-[0.2em] heading-font">{s.subtitle}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA - Dark */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[#030a16]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(212,168,67,0.06)_0%,transparent_60%)]"></div>
        <div className="relative z-10 py-14 lg:py-18">
          <div className="container mx-auto px-6 text-center">
            <div className="max-w-2xl mx-auto p-10 sm:p-12 rounded-2xl border border-white/5 bg-white/2">
              <h4 className="heading-font text-[11px] text-eurogold-400 tracking-[0.5em] uppercase mb-3 font-bold">Get Verified</h4>
              <h2 className="heading-font text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">Start Your BRSR Journey</h2>
              <p className="text-white/45 mb-6 max-w-lg mx-auto text-sm leading-relaxed">Our ESG and sustainability experts are ready to guide your organization through BRSR verification and compliance.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/contact" className="inline-flex items-center justify-center gap-2 heading-font text-[11px] font-bold uppercase tracking-[0.2em] text-[#030a16] bg-eurogold-400 rounded-full px-8 py-3.5 hover:bg-eurogold-300 transition-all shadow-lg shadow-eurogold-400/20">
                  Get Started <i className="fas fa-arrow-right text-[9px]"></i>
                </Link>
                <a href="tel:+917009007527" className="inline-flex items-center justify-center gap-2 heading-font text-[11px] font-bold uppercase tracking-[0.2em] text-white border border-white/15 rounded-full px-8 py-3.5 hover:bg-white/5 transition-all">
                  <i className="fas fa-phone text-[9px]"></i> Call Us Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
