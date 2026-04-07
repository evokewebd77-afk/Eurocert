'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
const twoPillar = [
  { icon: 'fa-users', title: 'Labour Standards' },
  { icon: 'fa-hard-hat', title: 'Health & Safety' }
]

const twoPillarAdditional = [
  { icon: 'fa-cogs', title: 'Management Systems' },
  { icon: 'fa-id-card', title: 'Entitlement to Work' },
  { icon: 'fa-project-diagram', title: 'Subcontracting & Homeworking' },
  { icon: 'fa-leaf', title: 'Environment (Basic)' }
]

const fourPillarExtra = [
  { icon: 'fa-tree', title: 'Environment (Extended)', desc: 'Comprehensive environmental assessment.' },
  { icon: 'fa-handshake', title: 'Business Ethics', desc: 'Anti-bribery and corruption controls.' }
]

const smeta70Enhancements = [
  { icon: 'fa-users', title: 'Stronger Human Rights Focus', desc: 'Emphasis on modern slavery, worker welfare, and ethical treatment' },
  { icon: 'fa-link', title: 'Responsible Sourcing', desc: 'Better evaluation of ethical sourcing across supply chains' },
  { icon: 'fa-clipboard-check', title: 'Improved Audit Quality', desc: 'Enhanced consistency, transparency, and reliability' },
  { icon: 'fa-file-alt', title: 'Updated Reporting & CAPR', desc: 'More structured reports and corrective action tracking' }
]

const auditAreas = [
  { num: '01', title: 'Labour Standards' },
  { num: '02', title: 'Health & Safety' },
  { num: '03', title: 'Environment' },
  { num: '04', title: 'Business Ethics' },
  { num: '05', title: 'Management Systems' },
  { num: '06', title: 'Code Implementation' },
  { num: '07', title: 'Entitlement to Work' },
  { num: '08', title: 'Subcontracting' },
  { num: '09', title: 'Home Working' }
]

const rootCauseTypes = [
  { icon: 'fa-chalkboard-teacher', title: 'Training Issues', desc: 'Lack of adequate training for workers or management.' },
  { icon: 'fa-cogs', title: 'System Gaps', desc: 'Placing a system-based solution can prevent recurrence.' },
  { icon: 'fa-money-bill-wave', title: 'Cost Constraints', desc: 'Financial constraints preventing proper implementation.' },
  { icon: 'fa-user-minus', title: 'Workforce Shortage', desc: 'Insufficient workforce to meet compliance requirements.' },
  { icon: 'fa-question-circle', title: 'Other Operational Issues', desc: 'Additional root causes specific to the non-conformity.' }
]

const directoryBenefits = [
  'Global exposure to buyers',
  'Industry benchmarking',
  'Risk scoring',
  'Performance tracking'
]

const relatedServices = [
  { title: 'SA 8000', subtitle: 'Social Accountability', image: '/b1.png', link: '/social-audits/sa-8000' },
  { title: 'SLCP', subtitle: 'Social & Labor Convergence', image: '/b6.png', link: '/social-audits/slcp' },
  { title: 'Code of Conduct', subtitle: 'Brand & Retailer Audits', image: '/b3.png', link: '/social-audits/code-of-conduct' }
]

export default function SEDEX() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div>
      <TopBar />
      <Navbar />

      {/* Hero - Dark */}
      <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden bg-[#030a16]">
        <div className="absolute inset-0 z-0">
          <img src="/b2.png" className="w-full h-full object-cover opacity-30" alt="SEDEX SMETA Ethical Trade Audits" />
          <div className="absolute inset-0 bg-linear-to-b from-[#030a16]/70 via-[#030a16]/40 to-[#030a16]"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center py-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-eurogold-400/30 bg-eurogold-400/5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-eurogold-400 animate-pulse"></span>
            <span className="heading-font text-[10px] text-eurogold-400 tracking-[0.3em] uppercase font-bold">Supplier Ethical Data Exchange & Members Ethical Trade Audit</span>
          </div>
          <h1 className="heading-font text-4xl sm:text-6xl md:text-7xl font-bold text-white mb-3 tracking-tight" style={{ textShadow: '0 0 30px rgba(212,168,67,0.3)' }}>
            SEDEX / SMETA — <span className="text-eurogold-400">Ethical Trade Audits</span>
          </h1>
          <p className="text-white/50 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Sedex Audit — Step by Step. An approved auditing company authorized to conduct Sedex audits, delivering high-quality reports that are easily understood by both buyers and suppliers.
          </p>
        </div>
      </section>

      {/* What is Sedex - Light */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-10 items-start">
            <div className="lg:col-span-3 space-y-6">
              <div>
                <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">Audit Overview</h4>
                <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                  What is <span className="text-euro-600">Sedex?</span>
                </h2>
              </div>
              <p className="text-slate-500 text-[15px] leading-relaxed">
                <strong className="text-slate-700">Sedex (Supplier Ethical Data Exchange)</strong> is a global platform that enables businesses to share and manage ethical data related to their supply chains. It is a <strong className="text-slate-700">non-profit organization</strong> that operates through a secure online database, helping organizations improve ethical and responsible business practices.
              </p>
              <p className="text-slate-500 text-[15px] leading-relaxed">
                Sedex is widely used by suppliers, manufacturers, and brands to share data on labour standards, improve working conditions, and ensure transparency in supply chains. Sedex uses the <strong className="text-slate-700">Ethical Trade Initiative (ETI) Base Code</strong> as the foundation for its audits.
              </p>
              <p className="text-slate-500 text-sm leading-relaxed p-4 bg-euro-50/60 rounded-xl border-l-4 border-euro-600 italic">
                There is no practical difference between Sedex and SMETA from a user&apos;s perspective—Sedex is the platform, while SMETA is the audit methodology.
              </p>
              <div className="p-6 rounded-2xl border border-euro-100 bg-euro-50/40">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-euro-600 flex items-center justify-center">
                    <i className="fas fa-info-circle text-white text-xs"></i>
                  </div>
                  <h4 className="heading-font text-[11px] text-euro-600 font-bold uppercase tracking-widest">Important Note</h4>
                </div>
                <ul className="space-y-2 text-slate-500 text-sm leading-relaxed">
                  <li>• Sedex is <strong className="text-slate-700">NOT a certification</strong></li>
                  <li>• SMETA audits result in an <strong className="text-slate-700">audit report</strong>, not a certificate</li>
                  <li>• The <strong className="text-slate-700">Sedex logo cannot be used</strong> on products or marketing materials</li>
                  <li>• Only registered members can state their Sedex membership status</li>
                </ul>
              </div>
            </div>
            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden shadow-xl border border-slate-100 h-[320px] md:h-[400px] group">
              <img src="/b2.png" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="SEDEX SMETA Ethical Trade Audits" />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/20 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* What is SMETA + SMETA 7.0 - Soft BG */}
      <section className="py-14 lg:py-18 bg-[#f8fafc]">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="p-8 bg-white rounded-2xl border border-slate-100 hover:border-euro-200 hover:shadow-lg transition-all duration-300">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-euro-600 flex items-center justify-center">
                  <i className="fas fa-clipboard-check text-white text-sm"></i>
                </div>
                <h4 className="heading-font text-euro-600 font-bold text-sm uppercase tracking-widest">What is SMETA Audit?</h4>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-3">
                <strong className="text-slate-700">SMETA (Sedex Members Ethical Trade Audit)</strong> is the audit methodology developed by Sedex members. It provides a standardized approach to evaluate labour conditions, health & safety, environmental practices, and business ethics.
              </p>
              <p className="text-slate-500 text-sm leading-relaxed">
                SMETA is based on the <strong className="text-slate-700">ETI Base Code</strong>, local laws & regulations, and <strong className="text-slate-700">ILO (International Labour Organization) conventions</strong>.
              </p>
            </div>

            {/* SMETA 7.0 - Latest Version */}
            <div className="p-8 bg-white rounded-2xl border-2 border-euro-200 hover:shadow-lg transition-all duration-300">
              <div className="flex items-center gap-3 mb-5">
                <span className="px-3 py-1 rounded-lg bg-euro-600 text-white heading-font text-xs font-bold">SMETA 7.0</span>
                <h4 className="heading-font text-euro-600 font-bold text-sm uppercase tracking-widest">SMETA Version Upgrade – What&apos;s New?</h4>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-5">
                <strong className="text-slate-700">SMETA 7.0</strong> is the latest version of the Sedex audit methodology. This update reflects a significant evolution in ethical auditing practices.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {smeta70Enhancements.map((e, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 bg-euro-50/40 rounded-xl border border-euro-100">
                    <div className="w-9 h-9 rounded-lg bg-euro-600 flex items-center justify-center shrink-0">
                      <i className={`fas ${e.icon} text-white text-xs`}></i>
                    </div>
                    <div>
                      <h5 className="heading-font text-[11px] font-bold uppercase tracking-widest text-slate-900 mb-1">{e.title}</h5>
                      <p className="text-slate-500 text-xs leading-relaxed">{e.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Previous Version: SMETA 6.1 */}
            <div className="p-8 bg-white rounded-2xl border border-slate-100">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-euro-600 flex items-center justify-center">
                  <i className="fas fa-file-alt text-white text-sm"></i>
                </div>
                <h4 className="heading-font text-euro-600 font-bold text-sm uppercase tracking-widest">Previous Version: SMETA 6.1</h4>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-3">
                SMETA 6.1 included three main components:
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-3">
                  <i className="fas fa-check text-euro-600 text-xs shrink-0"></i>
                  <span className="text-slate-500 text-sm">Best Practice Guidance</span>
                </li>
                <li className="flex items-center gap-3">
                  <i className="fas fa-check text-euro-600 text-xs shrink-0"></i>
                  <span className="text-slate-500 text-sm">Report Format</span>
                </li>
                <li className="flex items-center gap-3">
                  <i className="fas fa-check text-euro-600 text-xs shrink-0"></i>
                  <span className="text-slate-500 text-sm">CAPR Format</span>
                </li>
              </ul>
              <p className="text-slate-500 text-sm leading-relaxed mt-3">
                SMETA 7.0 builds on these with improved clarity and stronger compliance checks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2-Pillar & 4-Pillar Audit - Light */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">Audit Methodology</h4>
              <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                What Does a Sedex Auditor <span className="text-euro-600">Check?</span>
              </h2>
              <p className="text-slate-400 text-sm mt-3 max-w-3xl mx-auto leading-relaxed">
                SMETA audits are conducted under two options: 2-Pillar and 4-Pillar
              </p>
            </div>

            {/* 2 Pillar */}
            <div className="mb-8">
              <h3 className="heading-font text-lg font-bold text-slate-900 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-euro-600 flex items-center justify-center text-white text-xs font-bold">2P</span>
                SMETA Two-Pillar Audit
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                {twoPillar.map((p, i) => (
                  <div key={i} className="flex items-center gap-4 p-5 bg-euro-50/40 rounded-2xl border border-euro-100">
                    <div className="w-11 h-11 rounded-xl bg-euro-600 flex items-center justify-center shrink-0">
                      <i className={`fas ${p.icon} text-white text-sm`}></i>
                    </div>
                    <h4 className="heading-font text-[12px] font-bold uppercase tracking-widest text-slate-900">{p.title}</h4>
                  </div>
                ))}
              </div>
              <p className="heading-font text-[11px] text-euro-600 font-bold uppercase tracking-widest mb-3">Additional Elements:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {twoPillarAdditional.map((a, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-[#f8fafc] rounded-xl border border-slate-100">
                    <div className="w-9 h-9 rounded-lg bg-euro-50 flex items-center justify-center text-euro-600 shrink-0">
                      <i className={`fas ${a.icon} text-sm`}></i>
                    </div>
                    <span className="heading-font text-[10px] font-bold uppercase tracking-widest text-slate-700">{a.title}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4 Pillar */}
            <div>
              <h3 className="heading-font text-lg font-bold text-slate-900 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-euro-600 flex items-center justify-center text-white text-xs font-bold">4P</span>
                SMETA Four-Pillar Audit (Additionally Covers)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {fourPillarExtra.map((p, i) => (
                  <div key={i} className="p-6 bg-[#f8fafc] rounded-2xl border border-slate-100 hover:border-euro-200 hover:shadow-lg transition-all duration-300 group">
                    <div className="w-11 h-11 rounded-xl bg-euro-50 flex items-center justify-center text-euro-600 mb-3 group-hover:bg-euro-600 group-hover:text-white transition-all duration-300">
                      <i className={`fas ${p.icon} text-base`}></i>
                    </div>
                    <h4 className="heading-font text-[11px] font-bold uppercase tracking-widest text-slate-900 mb-2">{p.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{p.desc}</p>
                  </div>
                ))}
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mt-4 p-4 bg-euro-50/40 rounded-xl border border-euro-100">
                <i className="fas fa-info-circle text-euro-600 mr-2"></i>
                Eurocert is particularly equipped to add value in these pillars because of our experience with sustainability initiatives and vendor audits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Areas of Sedex Audit - Soft BG */}
      <section className="py-14 lg:py-18 bg-[#f8fafc]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">Audit Scope</h4>
              <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                Audit Scope – <span className="text-euro-600">Areas Covered</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {auditAreas.map((a, i) => (
                <div key={i} className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-slate-100 hover:border-euro-200 hover:shadow-lg transition-all duration-300 group">
                  <div className="w-10 h-10 rounded-xl bg-euro-50 flex items-center justify-center shrink-0 group-hover:bg-euro-600 transition-all duration-300">
                    <span className="heading-font text-euro-600 font-bold text-sm group-hover:text-white transition-all duration-300">{a.num}</span>
                  </div>
                  <h4 className="heading-font text-[11px] font-bold uppercase tracking-widest text-slate-900">{a.title}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SMETA Report & CAPR - Light */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">Reports & Compliance</h4>
              <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                SMETA Audit <span className="text-euro-600">Reports & CAPR</span>
              </h2>
            </div>
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="p-6 bg-[#f8fafc] rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-xl bg-euro-600 flex items-center justify-center">
                      <i className="fas fa-file-alt text-white text-xs"></i>
                    </div>
                    <h4 className="heading-font text-[11px] text-euro-600 font-bold uppercase tracking-widest">What Does a SMETA Report Look Like?</h4>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed mb-2">
                    A SMETA report typically exceeds <strong className="text-slate-700">80 pages</strong>, but key areas include:
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-3">
                      <i className="fas fa-check text-euro-600 text-xs mt-1 shrink-0"></i>
                      <span className="text-slate-500 text-sm"><strong className="text-slate-700">Version Number</strong></span>
                    </li>
                    <li className="flex items-start gap-3">
                      <i className="fas fa-check text-euro-600 text-xs mt-1 shrink-0"></i>
                      <span className="text-slate-500 text-sm"><strong className="text-slate-700">Audit Team</strong> (APSCA membership check)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <i className="fas fa-check text-euro-600 text-xs mt-1 shrink-0"></i>
                      <span className="text-slate-500 text-sm"><strong className="text-slate-700">Audit Findings & Non-conformities</strong></span>
                    </li>
                  </ul>
                </div>
                <div className="p-6 bg-[#f8fafc] rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-xl bg-euro-600 flex items-center justify-center">
                      <i className="fas fa-calendar-alt text-white text-xs"></i>
                    </div>
                    <h4 className="heading-font text-[11px] text-euro-600 font-bold uppercase tracking-widest">Report Validity</h4>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    There is no official validity period, but generally accepted for <strong className="text-slate-700">1 year</strong>, depending on buyer requirements.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="p-6 bg-[#f8fafc] rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-xl bg-euro-600 flex items-center justify-center">
                      <i className="fas fa-eye-slash text-white text-xs"></i>
                    </div>
                    <h4 className="heading-font text-[11px] text-euro-600 font-bold uppercase tracking-widest">Unable to See SMETA Report?</h4>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    After audit upload, suppliers must <strong className="text-slate-700">publish the report</strong> on the Sedex platform. Without publishing, buyers cannot access it and CAPR tracking cannot begin.
                  </p>
                </div>
                <div className="p-6 bg-[#f8fafc] rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-xl bg-euro-600 flex items-center justify-center">
                      <i className="fas fa-search text-white text-xs"></i>
                    </div>
                    <h4 className="heading-font text-[11px] text-euro-600 font-bold uppercase tracking-widest">Where to Find SMETA Reports?</h4>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Buyers should always access reports directly via the <strong className="text-slate-700">Sedex platform</strong>. Avoid using shared PDFs, as they may be altered.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Root Cause & CAPR - Dark */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[#030a16]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,168,67,0.06)_0%,transparent_60%)]"></div>
        <div className="relative z-10 py-14 lg:py-18">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-10">
                <h4 className="heading-font text-[11px] text-eurogold-400 tracking-[0.5em] uppercase mb-2 font-bold">SMETA CAPR</h4>
                <h3 className="heading-font text-3xl md:text-4xl font-bold text-white tracking-tight">
                  Root Cause & <span className="text-eurogold-400">Corrective Action</span>
                </h3>
                <p className="text-white/40 text-sm mt-3 max-w-3xl mx-auto leading-relaxed">
                  Every audit identifies non-conformities, which require root cause analysis. A strong focus should be on system-based solutions to prevent recurrence.
                </p>
              </div>
              <div className="grid lg:grid-cols-[1fr,420px] gap-8">
                <div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                    {rootCauseTypes.map((r, i) => (
                      <div key={i} className="p-5 rounded-2xl border border-white/5 bg-white/2 text-center">
                        <div className="w-11 h-11 rounded-xl bg-eurogold-400/10 flex items-center justify-center mx-auto mb-3">
                          <i className={`fas ${r.icon} text-eurogold-400 text-sm`}></i>
                        </div>
                        <h4 className="heading-font text-[11px] font-bold uppercase tracking-widest text-white mb-2">{r.title}</h4>
                        <p className="text-white/40 text-xs leading-relaxed">{r.desc}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-6 rounded-2xl border border-white/5 bg-white/2">
                    <p className="text-white/50 text-sm leading-relaxed mb-3">
                      Common root causes include training issues, system gaps, cost constraints, workforce shortage, and other operational issues.
                    </p>
                    <p className="text-white/50 text-sm leading-relaxed">
                      A strong focus should be on <strong className="text-white/70">system-based solutions</strong> to prevent recurrence. A system combines process and communication—placing robust monitoring and reporting can help avoid future non-conformities.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col justify-center">
                  <div className="rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_40px_rgba(212,168,67,0.1)]">
                    <iframe
                      className="w-full aspect-video"
                      src="https://www.youtube.com/embed/XHVNe6bEgD8"
                      title="SMETA Root Cause & Corrective Action"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <p className="text-white/30 text-xs text-center mt-3 font-medium uppercase tracking-widest">Watch: SMETA CAPR Guide</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SMETA Checklist & Sedex Advance - Soft BG */}
      <section className="py-14 lg:py-18 bg-[#f8fafc]">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8">
            <div className="p-8 bg-white rounded-2xl border border-slate-100 hover:border-euro-200 hover:shadow-lg transition-all duration-300">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-euro-600 flex items-center justify-center">
                  <i className="fas fa-list-alt text-white text-sm"></i>
                </div>
                <h4 className="heading-font text-euro-600 font-bold text-sm uppercase tracking-widest">SMETA Audit Checklist</h4>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-3">
                The best way to prepare: start with <strong className="text-slate-700">SAQ (Self-Assessment Questionnaire)</strong>, add <strong className="text-slate-700">local legal requirements</strong>, and customize the checklist based on your operations.
              </p>
            </div>
            <div className="p-8 bg-white rounded-2xl border border-slate-100 hover:border-euro-200 hover:shadow-lg transition-all duration-300">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-euro-600 flex items-center justify-center">
                  <i className="fas fa-laptop text-white text-sm"></i>
                </div>
                <h4 className="heading-font text-euro-600 font-bold text-sm uppercase tracking-widest">Sedex Advance Platform</h4>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                <strong className="text-slate-700">Sedex Advance</strong> is the official platform used to manage profiles, upload audit reports, track corrective actions, and share compliance data.
              </p>
            </div>
          </div>

          {/* Sedex Member Directory */}
          <div className="max-w-5xl mx-auto mt-8 p-8 bg-white rounded-2xl border border-slate-100">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-euro-600 flex items-center justify-center">
                <i className="fas fa-address-book text-white text-sm"></i>
              </div>
              <h4 className="heading-font text-euro-600 font-bold text-sm uppercase tracking-widest">Sedex Member Directory</h4>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-4">
              Available at an additional cost, the Sedex Member Directory offers:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {directoryBenefits.map((b, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-[#f8fafc] rounded-xl border border-slate-100">
                  <i className="fas fa-check-circle text-euro-600 text-sm shrink-0"></i>
                  <span className="text-slate-600 text-sm font-medium">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How to Become Auditor + Membership - Light */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-6">
            <div className="p-6 bg-[#f8fafc] rounded-2xl border border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-euro-600 flex items-center justify-center mb-4">
                <i className="fas fa-user-tie text-white text-sm"></i>
              </div>
              <h4 className="heading-font text-[11px] font-bold uppercase tracking-widest text-slate-900 mb-3">How to Become a Sedex Auditor?</h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                To become an auditor: must be a member of <strong className="text-slate-700">APSCA (Association of Professional Social Compliance Auditors)</strong>, work with an approved audit firm, and pass required certification exams.
              </p>
            </div>
            <div className="p-6 bg-[#f8fafc] rounded-2xl border border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-euro-600 flex items-center justify-center mb-4">
                <i className="fas fa-sync-alt text-white text-sm"></i>
              </div>
              <h4 className="heading-font text-[11px] font-bold uppercase tracking-widest text-slate-900 mb-3">Membership Renewal</h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                Sedex membership is <strong className="text-slate-700">annual</strong> and renewed through the Sedex Advance platform.
              </p>
            </div>
            <div className="p-6 bg-[#f8fafc] rounded-2xl border border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-euro-600 flex items-center justify-center mb-4">
                <i className="fas fa-building text-white text-sm"></i>
              </div>
              <h4 className="heading-font text-[11px] font-bold uppercase tracking-widest text-slate-900 mb-3">New Factory Steps</h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                1. Register on Sedex platform → 2. Complete SAQ → 3. Pay membership fee → 4. Prepare for audit → 5. Review ETI Code & legal requirements
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Eurocert - Dark */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[#030a16]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,168,67,0.06)_0%,transparent_60%)]"></div>
        <div className="relative z-10 py-14 lg:py-18">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-10">
                <h4 className="heading-font text-[11px] text-eurogold-400 tracking-[0.5em] uppercase mb-2 font-bold">Approved Auditing Company</h4>
                <h3 className="heading-font text-3xl md:text-4xl font-bold text-white tracking-tight">
                  Why Use <span className="text-eurogold-400">Eurocert</span> for Sedex Audits?
                </h3>
              </div>
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="p-8 rounded-2xl border border-white/5 bg-white/2">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-eurogold-400/10 flex items-center justify-center">
                      <i className="fas fa-shield-alt text-eurogold-400 text-sm"></i>
                    </div>
                    <h4 className="heading-font text-white font-bold text-sm uppercase tracking-widest">Dedicated Expertise</h4>
                  </div>
                  <p className="text-white/50 text-sm leading-relaxed mb-3">
                    Experienced social audit professionals with expertise in both <strong className="text-white/70">2-Pillar & 4-Pillar audits</strong>. Anonymous worker surveys for deeper insights.
                  </p>
                </div>
                <div className="p-8 rounded-2xl border border-white/5 bg-white/2">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-eurogold-400/10 flex items-center justify-center">
                      <i className="fas fa-chart-line text-eurogold-400 text-sm"></i>
                    </div>
                    <h4 className="heading-font text-white font-bold text-sm uppercase tracking-widest">Supply Chain Excellence</h4>
                  </div>
                  <p className="text-white/50 text-sm leading-relaxed mb-3">
                    Strong background in sustainability initiatives. Expertise in vendor & social audits. Custom dashboards and reporting solutions.
                  </p>
                </div>
              </div>
              <div className="p-5 mt-8 rounded-xl border border-eurogold-400/20 bg-eurogold-400/5 text-center">
                <p className="text-white/60 text-sm leading-relaxed">
                  We are an <span className="text-eurogold-400 font-bold">approved auditing company</span> authorized to conduct Sedex audits, providing <strong className="text-white/70">clear, reliable, and high-quality reports</strong>.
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

      {/* Related Services - Soft */}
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
              <h4 className="heading-font text-[11px] text-eurogold-400 tracking-[0.5em] uppercase mb-3 font-bold">Get Started</h4>
              <h2 className="heading-font text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">Start Your SMETA Audit Today</h2>
              <p className="text-white/45 mb-6 max-w-lg mx-auto text-sm leading-relaxed">Our approved Sedex auditors are ready to guide your organization through SMETA 2-Pillar or 4-Pillar audits.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/contact" className="inline-flex items-center justify-center gap-2 heading-font text-[11px] font-bold uppercase tracking-[0.2em] text-[#030a16] bg-eurogold-400 rounded-full px-8 py-3.5 hover:bg-eurogold-300 transition-all shadow-lg shadow-eurogold-400/20">
                  Get Started <i className="fas fa-arrow-right text-[9px]"></i>
                </Link>
                <a href="tel:+919316012883" className="inline-flex items-center justify-center gap-2 heading-font text-[11px] font-bold uppercase tracking-[0.2em] text-white border border-white/15 rounded-full px-8 py-3.5 hover:bg-white/5 transition-all">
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
