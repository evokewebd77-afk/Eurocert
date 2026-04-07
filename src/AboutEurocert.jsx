'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import MeetOurExperts from './components/MeetOurExperts'

const services = [
  {
    category: 'Social & Ethical Audits',
    icon: 'fa-handshake',
    items: [
      { title: 'SEDEX / SMETA Audits', desc: 'Ethical supply-chain audits focusing on labour standards, working conditions, health & safety, and environmental compliance.' },
      { title: 'SA8000 Certification', desc: 'An internationally recognized standard for social accountability, ensuring fair labour practices and worker welfare.' },
    ]
  },
  {
    category: 'Quality, Safety & Product Certifications',
    icon: 'fa-shield-alt',
    items: [
      { title: 'CE Marking Certification', desc: 'For products such as machinery, construction materials, lifts, pressure equipment, EN 1090, PED, ATEX and more.' },
      { title: 'ISO Management System Certifications', desc: 'Including ISO 9001, ISO 14001, ISO 45001, ISO 50001, ISO 27001, and others.' },
    ]
  },
  {
    category: 'Sustainability & Sector-Specific Standards',
    icon: 'fa-leaf',
    items: [
      { title: 'Food Safety & Agriculture', desc: 'FSSC 22000, HACCP, GLOBALGAP, IFS certifications for food safety and agricultural standards.' },
      { title: 'Social & Sustainability Standards', desc: 'WRAP, RMI, SLCP, RJC — social and sustainability certifications.' },
      { title: 'Environmental Compliance', desc: 'Carbon footprint & environmental compliance certifications.' },
    ]
  }
]

const strengths = [
  'Impartial and transparent certification services — based on a strict ethical code.',
  'Globally accepted certificates and audits — trusted by international buyers and regulators.',
  'Custom guidance & support throughout the certification lifecycle.',
  'Professional and experienced audit teams trained internationally.',
  'Fast, reliable processes and responsive customer service.',
]

export default function AboutEurocert() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div>
      <TopBar />
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden bg-[#030a16]">
        <div className="absolute inset-0 z-0">
          <img src="/h0.png" className="w-full h-full object-cover opacity-30" alt="About Eurocert Asia" />
          <div className="absolute inset-0 bg-linear-to-b from-[#030a16]/70 via-[#030a16]/40 to-[#030a16]"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center py-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-eurogold-400/30 bg-eurogold-400/5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-eurogold-400 animate-pulse"></span>
            <span className="heading-font text-[10px] text-eurogold-400 tracking-[0.3em] uppercase font-bold">Established 1998 — Global Certification Network</span>
          </div>
          <h1 className="heading-font text-4xl sm:text-6xl md:text-7xl font-bold text-white mb-3 tracking-tight" style={{ textShadow: '0 0 30px rgba(212,168,67,0.3)' }}>
            About <span className="text-eurogold-400">Eurocert Asia</span>
          </h1>
          <p className="text-white/50 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            A leading independent third-party certification, compliance, audit, and inspection body
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-3 space-y-6">
              <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase font-bold">Who We Are</h4>
              <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                Eurocert Inspection <span className="text-euro-600">Services Pvt. Ltd.</span>
              </h2>
              <p className="text-slate-500 text-[15px] leading-relaxed">
                Eurocert Asia — officially operating as Eurocert Inspection Services Pvt. Ltd. — is a leading independent third-party certification, compliance, audit, and inspection body headquartered in Panchkula, Haryana, India. It is part of the global Eurocert network, whose parent certification body (Eurocert SA) was established in 1998 in Athens, Greece.
              </p>
              <p className="text-slate-500 text-[15px] leading-relaxed">
                Eurocert Asia helps businesses of all sizes meet international regulatory, quality, social accountability, and sustainability standards — enabling access to new markets, stronger reputation, and continued growth. Its team comprises highly qualified auditors and specialists trained across India, Asia, and Europe in fields such as law, management, human resources, and industry compliance.
              </p>
            </div>
            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden shadow-xl border border-slate-100 h-[320px] md:h-[400px] group">
              <img src="/a1.png" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Eurocert Asia" />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/20 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-14 lg:py-18 bg-[#f8fafc]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-3 font-bold">Our Services</h4>
            <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              What We <span className="text-euro-600">Do</span>
            </h2>
            <p className="text-slate-400 text-sm mt-3 max-w-xl mx-auto">Comprehensive certification and compliance services supporting organizations in demonstrating conformity with global standards</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((group, gi) => (
              <div key={gi} className="bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="bg-[#030a16] px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-eurogold-400/15 flex items-center justify-center shrink-0">
                      <i className={`fas ${group.icon} text-eurogold-400 text-sm`}></i>
                    </div>
                    <h3 className="heading-font text-sm font-bold text-white uppercase tracking-widest">{group.category}</h3>
                  </div>
                </div>
                <div className="p-6 space-y-5">
                  {group.items.map((item, ii) => (
                    <div key={ii}>
                      <h4 className="heading-font text-sm font-bold text-slate-800 uppercase tracking-wider mb-1">{item.title}</h4>
                      <p className="text-slate-500 text-[13px] leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Eurocert Asia */}
      <section className="py-14 lg:py-18 bg-[#030a16] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,168,67,0.06)_0%,transparent_60%)]"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h4 className="heading-font text-[11px] text-eurogold-400 tracking-[0.5em] uppercase mb-3 font-bold">Why Us</h4>
              <h2 className="heading-font text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-8">
                Why Choose <span className="text-eurogold-400">Eurocert Asia</span>
              </h2>
              <p className="text-white/50 text-[15px] leading-relaxed mb-8">
                Eurocert Asia partners with companies that want credible, globally recognized certification and independent audit reports. These qualities make Eurocert Asia a strategic partner for manufacturers, exporters, and service providers seeking international marketplace entry and compliance assurance.
              </p>
              <div className="space-y-4">
                {strengths.map((item, i) => (
                  <div key={i} className="flex items-start gap-4 group">
                    <div className="w-8 h-8 rounded-lg bg-eurogold-400/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-eurogold-400/20 transition">
                      <i className="fas fa-check text-eurogold-400 text-[10px]"></i>
                    </div>
                    <p className="text-white/70 text-sm leading-relaxed group-hover:text-white/90 transition">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(212,168,67,0.1)] h-[350px] md:h-[420px] group flex items-center justify-center bg-white/5">
              <img src="/Untitled design (19).png" className="w-full h-full object-contain p-4 transition-transform duration-700 group-hover:scale-105" alt="Why Eurocert" />
              <div className="absolute inset-0 bg-linear-to-t from-[#030a16]/30 via-transparent to-transparent pointer-events-none"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 rounded-2xl bg-euro-600/10 flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-bullseye text-euro-600 text-xl"></i>
            </div>
            <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-3 font-bold">Our Purpose</h4>
            <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight mb-6">
              Our <span className="text-euro-600">Mission</span>
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed">
              To empower businesses with clear guidance, fair and transparent audits, and globally recognized certifications — so they can build trust with clients, win contracts, and expand without barriers.
            </p>
          </div>
        </div>
      </section>

      <MeetOurExperts variant="light" />

      {/* Contact & Headquarters */}
      <section className="py-14 lg:py-18 bg-[#030a16] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(212,168,67,0.06)_0%,transparent_60%)]"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h4 className="heading-font text-[11px] text-eurogold-400 tracking-[0.5em] uppercase mb-3 font-bold">Get In Touch</h4>
            <h2 className="heading-font text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-8">
              Contact &amp; <span className="text-eurogold-400">Headquarters</span>
            </h2>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-10 space-y-5">
              <p className="text-white/80 text-base font-semibold">Eurocert Inspection Services Pvt. Ltd.</p>
              <p className="text-white/50 text-sm leading-relaxed">304-Midtown Tower, Peer Muchalla,<br />Panchkula, Haryana 134109, India</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-2">
                <a href="tel:+919316012883" className="flex items-center gap-3 text-eurogold-400 hover:text-eurogold-300 transition">
                  <div className="w-10 h-10 rounded-xl bg-eurogold-400/10 flex items-center justify-center">
                    <i className="fas fa-phone-alt text-eurogold-400 text-sm"></i>
                  </div>
                  <span className="heading-font text-sm font-bold">+91-9316012883</span>
                </a>
                <a href="mailto:info@eurocert.in" className="flex items-center gap-3 text-eurogold-400 hover:text-eurogold-300 transition">
                  <div className="w-10 h-10 rounded-xl bg-eurogold-400/10 flex items-center justify-center">
                    <i className="fas fa-envelope text-eurogold-400 text-sm"></i>
                  </div>
                  <span className="heading-font text-sm font-bold">info@eurocert.in</span>
                </a>
              </div>
            </div>
            <Link href="/contact" className="inline-flex items-center gap-3 heading-font text-[11px] font-bold uppercase tracking-[0.2em] text-eurogold-400 border border-eurogold-400/30 rounded-full px-8 py-4 hover:bg-eurogold-400/10 transition-all group mt-8">
              Contact Us <i className="fas fa-arrow-right text-[10px] transition-transform group-hover:translate-x-1"></i>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
