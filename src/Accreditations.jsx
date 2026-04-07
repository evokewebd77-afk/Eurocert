'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
const stats = [
  { value: '25+', label: 'Years of Excellence' },
  { value: '50+', label: 'Certification Types' },
  { value: '3', label: 'Continents Served' },
  { value: '1000+', label: 'Certified Clients' }
]

const accreditationsList = [
  { standard: 'SA8000:2014', desc: 'Social Accountability Standard', link: 'http://www.saasaccreditation.org/?q=node/88' },
  { standard: 'ISO 9001:2015', desc: 'Quality Management System', link: 'http://www.esyd.gr/portal/p/esyd/en/showOrgInfo.jsp?id=17589' },
  { standard: 'ISO 14001:2015', desc: 'Environmental Management System' },
  { standard: 'ISO 45001:2018', desc: 'Occupational Health and Safety Management System' },
  { standard: 'ISO 22000:2018', desc: 'Food Safety Management System' },
  { standard: 'ISO/IEC 27001:2013', desc: 'Information Security Management System' },
  { standard: 'ISO 50001:2011', desc: 'Energy Management System' },
  { standard: 'AGRO 2.1 & 2.2', desc: 'Systems of Integrated Management in Agricultural Production & Rural Environment' },
  { standard: 'ELOT 1429:2008', desc: 'Managerial Capability of Organizations Implementing Projects of Public Interest' },
  { standard: 'ELOT 1435:2009', desc: 'Management System of Companies Providing Communication Services' },
  { standard: 'E.C. Directives', desc: 'Quality Assurance Systems' },
  { standard: 'EMAS 1221:2009', desc: 'Eco Management Audit Scheme' },
  { standard: 'GHG Verification', desc: 'Verifications of Greenhouse Gases Emissions' },
  { standard: 'Proficiency Testing', desc: 'Proficiency Testing Services' },
  { standard: 'ADR', desc: 'European Agreement – Inspection of vehicles for carriage of dangerous goods by road' },
  { standard: 'Industrial Products', desc: 'Lifts, Lifting Equipment, Pressure Equipment, Machinery etc.' },
  { standard: 'ISO/IEC 22301:2012', desc: 'Business Continuity Management System' },
  { standard: 'IFS', desc: 'International Food Standard' },
  { standard: 'GlobalGAP', desc: 'Global Good Agricultural Practices' },
  { standard: 'Organic Products', desc: 'Organic Products Certification' },
  { standard: 'E.C. Directives', desc: 'Products Certification & Inspection' },
  { standard: 'ISO/IEC 20000-1:2011', desc: 'Information Technology Service Management System' },
  { standard: 'ISO 39001:2012', desc: 'Road Traffic Safety Management System' },
  { standard: 'FSSC 22000', desc: 'Food Safety Management System Certification' },
  { standard: 'ELOT EN 15224:2012', desc: 'Quality Management Systems for Healthcare' }
]

const CheckIcon = () => (
  <svg className="w-5 h-5 text-eurogold-400 drop-shadow-[0_0_5px_rgba(212,168,67,0.5)] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293l-4 4a1 1 0 01-1.414 0l-2-2a1 1 0 111.414-1.414L9 10.586l3.293-3.293a1 1 0 111.414 1.414z"/>
  </svg>
)

export default function Accreditations() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div>
      <TopBar />
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-[#030a16]">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/Video_Generation_From_Image.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[#030a16]/70"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,168,67,0.08)_0%,transparent_60%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(19,62,124,0.15)_0%,transparent_50%)]"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center py-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-eurogold-400/30 bg-eurogold-400/5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-eurogold-400 animate-pulse"></span>
            <span className="heading-font text-[10px] text-eurogold-400 tracking-[0.3em] uppercase font-bold">Internationally Recognized</span>
          </div>
          <h1 className="heading-font text-4xl sm:text-6xl md:text-7xl font-bold text-white mb-3 tracking-tight" style={{ textShadow: '0 0 30px rgba(212,168,67,0.3)' }}>
            Accredited <span className="text-eurogold-400">Excellence</span>
          </h1>
          <p className="text-white/50 text-sm md:text-base max-w-2xl mx-auto leading-relaxed mb-10">
            Internationally recognized certifications that validate our commitment to quality, integrity, and professional excellence across global markets.
          </p>

          {/* Hero Mini Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {[
              { icon: 'fa-trophy', val: '25+ Years', sub: 'Excellence' },
              { icon: 'fa-globe', val: 'Global', sub: 'Reach' },
              { icon: 'fa-check-circle', val: 'Accredited', sub: 'Verified' },
              { icon: 'fa-lock', val: 'Trusted', sub: 'Intelligence' }
            ].map((item, i) => (
              <div key={i} className="p-4 rounded-2xl border border-white/5 bg-white/2 text-center">
                <div className="w-9 h-9 rounded-xl bg-eurogold-400/10 flex items-center justify-center mx-auto mb-2">
                  <i className={`fas ${item.icon} text-eurogold-400 text-xs`}></i>
                </div>
                <p className="heading-font text-white font-bold text-sm">{item.val}</p>
                <p className="text-white/40 text-[10px] uppercase tracking-widest heading-font">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-euro-600 py-8">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto text-center">
            {stats.map((stat, i) => (
              <div key={i}>
                <span className="heading-font text-white font-bold text-3xl md:text-4xl block mb-1">{stat.value}</span>
                <span className="text-white/70 text-[10px] uppercase tracking-[0.2em] heading-font font-bold">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Accreditations of Eurocert S.A ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[#030a16]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(212,168,67,0.05)_0%,transparent_60%)]"></div>
        <div className="relative z-10 py-14 lg:py-18">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-10">
                <h4 className="heading-font text-[11px] text-eurogold-400 tracking-[0.5em] uppercase mb-2 font-bold">Complete Registry</h4>
                <h2 className="heading-font text-3xl md:text-4xl font-bold text-white tracking-tight">Accreditations of Eurocert S.A</h2>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {accreditationsList.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-xl border border-white/5 bg-white/2 hover:border-eurogold-400/20 transition-all duration-300 group">
                    <CheckIcon />
                    <div className="min-w-0">
                      <h5 className="heading-font text-[10px] font-bold text-eurogold-400 uppercase tracking-widest mb-0.5">{item.standard}</h5>
                      <p className="text-white/50 text-xs leading-relaxed">{item.desc}</p>
                      {item.link && (
                        <a href={item.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[9px] text-euro-400 hover:text-eurogold-400 mt-1 heading-font uppercase tracking-widest transition-colors">
                          Verify <i className="fas fa-external-link-alt text-[7px]"></i>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center mt-10 pt-8 border-t border-white/10">
                <p className="text-white/45 text-sm mb-4 max-w-lg mx-auto">
                  For Eurocert SA&apos;s story, journey, global presence, and why accredited certification matters — visit our Foundation page.
                </p>
                <Link
                  href="/foundation"
                  className="inline-flex items-center justify-center gap-2 heading-font text-[11px] font-bold uppercase tracking-[0.2em] text-[#030a16] bg-eurogold-400 rounded-full px-8 py-3 hover:bg-eurogold-300 transition-all"
                >
                  Our Foundation <i className="fas fa-arrow-right text-[9px]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
