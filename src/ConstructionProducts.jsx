'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
const services = [
  { icon: 'fa-shield-alt', title: 'Certification & Compliance', description: 'Complete CPR verification and CE marking support.' },
  { icon: 'fa-clipboard-check', title: 'Audit & Assessment', description: 'On-site inspections and technical file evaluation.' },
  { icon: 'fa-chalkboard-teacher', title: 'Training & Consultancy', description: 'Expert guidance on CPR documentation and compliance.' },
  { icon: 'fa-headset', title: 'Ongoing Support', description: 'Continuous compliance monitoring and updates.' },
  { icon: 'fa-file-alt', title: 'Documentation & Reporting', description: 'DoP preparation and technical documentation assistance.' },
  { icon: 'fa-sync-alt', title: 'Remediation Support', description: 'Correction of non-conformities and compliance gaps.' }
]

const benefits = [
  { icon: 'fa-check-circle', title: 'Regulatory Compliance', desc: 'Ensure full adherence to EU construction laws.' },
  { icon: 'fa-globe-europe', title: 'Market Access', desc: 'Enter and expand within European markets.' },
  { icon: 'fa-award', title: 'Quality Assurance', desc: 'Demonstrate safety and structural integrity.' },
  { icon: 'fa-trophy', title: 'Competitive Advantage', desc: 'Position your business as a trusted supplier.' },
  { icon: 'fa-shield-alt', title: 'Risk Reduction', desc: 'Minimize legal and compliance risks.' }
]

const relatedServices = [
  { title: 'Machinery CE Marking', subtitle: 'Directive 2006/42/EC', image: '/c4.png', link: '/machinery' },
  { title: 'LVD / EMC Compliance', subtitle: 'CE Directive', image: '/c8.png', link: '/lvd-emc' },
  { title: 'PED Certification', subtitle: 'Pressure Equipment Directive', image: '/c6.png', link: '/ped' }
]

const CheckIcon = () => (
  <svg className="w-5 h-5 text-eurogold-400 drop-shadow-[0_0_5px_rgba(212,168,67,0.5)] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293l-4 4a1 1 0 01-1.414 0l-2-2a1 1 0 111.414-1.414L9 10.586l3.293-3.293a1 1 0 111.414 1.414z"/>
  </svg>
)

export default function ConstructionProducts() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div>
      <TopBar />
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden bg-[#030a16]">
        <div className="absolute inset-0 z-0">
          <img src="/c2.png" className="w-full h-full object-cover opacity-30" alt="Construction Products" />
          <div className="absolute inset-0 bg-linear-to-b from-[#030a16]/70 via-[#030a16]/40 to-[#030a16]"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center py-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-eurogold-400/30 bg-eurogold-400/5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-eurogold-400 animate-pulse"></span>
            <span className="heading-font text-[10px] text-eurogold-400 tracking-[0.3em] uppercase font-bold">CPR — Regulation 305/2011</span>
          </div>
          <h1 className="heading-font text-4xl sm:text-6xl md:text-7xl font-bold text-white mb-3 tracking-tight" style={{ textShadow: '0 0 30px rgba(212,168,67,0.3)' }}>
            Construction Products <span className="text-eurogold-400">CE Certification</span>
          </h1>
          <p className="text-white/50 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            CPR 305/2011 Compliance for European Market Access. Comprehensive CPR compliance and CE marking services for construction materials and components — ensuring seamless entry into European markets with full regulatory confidence.
          </p>
        </div>
      </section>

      {/* ── Intro + What is CPR — Light ── */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-10 items-start">
            {/* Left: Text — 3 cols */}
            <div className="lg:col-span-3 space-y-6">
              <div>
                <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">Standard Overview</h4>
                <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                  CE Certification for <span className="text-euro-600">Construction Products</span>
                </h2>
              </div>
              <p className="text-slate-500 text-[15px] leading-relaxed">
                We provide end-to-end certification and compliance solutions aligned with <strong className="text-slate-700">Construction Products Regulation (CPR) 305/2011</strong>, helping organizations meet EU regulatory requirements and industry standards efficiently.
              </p>
              <div className="p-6 rounded-2xl border border-euro-100 bg-euro-50/40">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-euro-600 flex items-center justify-center">
                    <i className="fas fa-info-circle text-white text-xs"></i>
                  </div>
                  <h4 className="heading-font text-[11px] text-euro-600 font-bold uppercase tracking-widest">What is CPR?</h4>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed">
                  The <strong className="text-slate-700">Construction Products Regulation (CPR)</strong> ensures that reliable and standardized performance information is available to professionals, regulatory authorities, and end users and consumers. This helps demonstrate compliance while promoting safety, transparency, and best practices across the construction industry.
                </p>
              </div>
            </div>
            {/* Right: Image — 2 cols */}
            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden shadow-xl border border-slate-100 h-[320px] md:h-[400px] group">
              <img src="/c2.png" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Construction Products" />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/20 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CPR Regulation Detail — Dark ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[#030a16]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(212,168,67,0.05)_0%,transparent_60%)]"></div>

        <div className="relative z-10 py-14 lg:py-18">
          <div className="container mx-auto px-6">
            {/* Section heading */}
            <div className="text-center mb-10 max-w-3xl mx-auto">
              <h4 className="heading-font text-[11px] text-eurogold-400 tracking-[0.5em] uppercase mb-2 font-bold">Regulation 305/2011 — Key Insights</h4>
              <h2 className="heading-font text-3xl md:text-4xl font-bold text-white tracking-tight">
                CPR Framework &amp; Common Technical Language
              </h2>
            </div>

            {/* Two-column layout */}
            <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto mb-8">
              {/* What is a Construction Product */}
              <div className="p-6 rounded-2xl border border-white/5 bg-white/2">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-eurogold-400/10 flex items-center justify-center">
                    <i className="fas fa-building text-eurogold-400 text-xs"></i>
                  </div>
                  <h4 className="heading-font text-[11px] text-eurogold-400 font-bold uppercase tracking-widest">What is a Construction Product?</h4>
                </div>
                <p className="text-white/55 text-sm leading-relaxed italic">
                  Any product or combination of products manufactured and marketed for permanent incorporation in construction works, where its performance affects the overall performance of the structure.
                </p>
              </div>

              {/* Regulation 305/2011 */}
              <div className="p-6 rounded-2xl border border-white/5 bg-white/2">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-eurogold-400/10 flex items-center justify-center">
                    <i className="fas fa-gavel text-eurogold-400 text-xs"></i>
                  </div>
                  <h4 className="heading-font text-[11px] text-eurogold-400 font-bold uppercase tracking-widest">Regulation 305/2011 — Key Insights</h4>
                </div>
                <p className="text-white/55 text-sm leading-relaxed mb-3">
                  The CPR replaced Directive <strong className="text-white/70">89/106/EEC</strong> and established:
                </p>
                <ul className="space-y-2 text-white/55 text-sm">
                  <li>• Harmonized rules for <strong className="text-white/70">performance evaluation</strong></li>
                  <li>• Standardized framework for <strong className="text-white/70">CE marking</strong></li>
                  <li>• A unified <strong className="text-white/70">&quot;common technical language&quot;</strong> across Europe</li>
                </ul>
                <p className="text-white/55 text-sm leading-relaxed mt-3">
                  This simplifies product compliance and improves consistency in construction quality.
                </p>
              </div>
            </div>

            {/* Common Technical Language + Objectives of CPR side by side */}
            <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
              <div className="p-6 rounded-2xl border border-white/5 bg-white/2">
                <h4 className="heading-font text-[11px] text-eurogold-400 font-bold uppercase tracking-widest mb-4">
                  Common Technical Language — Who Uses It?
                </h4>
                <div className="space-y-3">
                  {[
                    { num: '01', text: 'Manufacturers — Declare product performance based on harmonized standards' },
                    { num: '02', text: 'Member State Authorities — Define regulatory requirements and compliance criteria' },
                    { num: '03', text: 'Users (Architects, Engineers, Builders) — Select suitable products based on intended application' }
                  ].map((item) => (
                    <div key={item.num} className="flex items-start gap-3">
                      <span className="heading-font text-eurogold-400 font-bold text-sm shrink-0 w-6 h-6 rounded-lg bg-eurogold-400/10 flex items-center justify-center">{item.num}</span>
                      <p className="text-white/55 text-sm leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl border border-white/5 bg-white/2">
                <h4 className="heading-font text-[11px] text-eurogold-400 font-bold uppercase tracking-widest mb-4">
                  Objectives of CPR
                </h4>
                <div className="space-y-3">
                  {[
                    'Clarify CE marking and regulatory concepts',
                    'Simplify procedures, especially for SMEs',
                    'Enhance reliability of performance data',
                    'Strengthen transparency in construction materials'
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckIcon />
                      <p className="text-white/55 text-sm leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CE Marking & Declaration of Performance — Light ── */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-10 max-w-3xl mx-auto">
            <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">Compliance Framework</h4>
            <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              CE Marking &amp; Declaration of Performance
            </h2>
          </div>

          <div className="max-w-5xl mx-auto">
            {/* Two cards side-by-side */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="relative p-6 rounded-2xl border border-euro-100 bg-linear-to-br from-euro-50/60 to-white overflow-hidden">
                <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-euro-600/3 flex items-center justify-center pointer-events-none">
                  <i className="fas fa-certificate text-euro-100 text-4xl"></i>
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-euro-600 flex items-center justify-center shrink-0">
                    <i className="fas fa-certificate text-white text-xs"></i>
                  </div>
                  <h4 className="heading-font text-[11px] text-euro-600 font-bold uppercase tracking-widest">CE Marking</h4>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed mb-3">
                  CE marking allows products to be <strong className="text-slate-700">legally marketed across EU member states</strong>. It confirms compliance with declared performance, is based on harmonized technical specifications, and indicates manufacturer responsibility.
                </p>
                <p className="text-slate-400 text-xs leading-relaxed p-3 bg-amber-50 rounded-lg border border-amber-100">
                  <i className="fas fa-exclamation-triangle text-amber-500 mr-1"></i>
                  <strong>Important:</strong> CE marking does not guarantee suitability for all applications — selection depends on project-specific requirements.
                </p>
              </div>

              <div className="relative p-6 rounded-2xl border border-euro-100 bg-linear-to-br from-euro-50/60 to-white overflow-hidden">
                <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-euro-600/3 flex items-center justify-center pointer-events-none">
                  <i className="fas fa-file-signature text-euro-100 text-4xl"></i>
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-euro-600 flex items-center justify-center shrink-0">
                    <i className="fas fa-file-signature text-white text-xs"></i>
                  </div>
                  <h4 className="heading-font text-[11px] text-euro-600 font-bold uppercase tracking-widest">Declaration of Performance (DoP)</h4>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed mb-3">
                  The <strong className="text-slate-700">Declaration of Performance (DoP)</strong> is a mandatory document when a product is covered under a harmonized standard or a European Technical Assessment (ETA) is issued.
                </p>
                <p className="text-slate-500 text-sm leading-relaxed mb-2"><strong className="text-slate-700">Key Points:</strong></p>
                <ul className="text-slate-500 text-sm space-y-1 mb-3">
                  <li>• Defines essential characteristics of the product</li>
                  <li>• Includes performance values or classes</li>
                  <li>• Holds the manufacturer accountable</li>
                </ul>
                <p className="text-slate-400 text-xs leading-relaxed">
                  <i className="fas fa-check text-euro-600 mr-1"></i> Authorities consider DoP reliable unless proven otherwise.
                </p>
              </div>
            </div>

            {/* Performance Information — compact 3-column */}
            <div className="p-6 rounded-2xl border border-slate-100 bg-[#f8fafc]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-euro-600 flex items-center justify-center">
                  <i className="fas fa-chart-bar text-white text-xs"></i>
                </div>
                <h4 className="heading-font text-[11px] text-euro-600 font-bold uppercase tracking-widest">Performance Information — How It&apos;s Presented</h4>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed mb-4">
                Understanding performance data is critical for decision-makers.
              </p>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { num: '01', title: 'Threshold', desc: 'Minimum performance requirement achieved' },
                  { num: '02', title: 'Declared Value', desc: 'Measured performance value' },
                  { num: '03', title: 'Class of Service', desc: 'Performance category or classification' }
                ].map((item) => (
                  <div key={item.num} className="text-center p-4 bg-white rounded-xl border border-slate-100 hover:border-euro-200 transition-colors">
                    <span className="heading-font text-eurogold-500 font-bold text-xl block mb-1">{item.num}</span>
                    <h5 className="heading-font text-[10px] font-bold text-slate-900 uppercase tracking-widest mb-1">{item.title}</h5>
                    <p className="text-slate-400 text-[11px] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Services Grid — Soft BG ── */}
      <section className="py-14 lg:py-18 bg-[#f8fafc]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-10">
            <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">Our Services</h4>
            <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Construction Products <span className="text-euro-600">Certification Services</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <div
                key={index}
               
               
                className="p-6 bg-white rounded-2xl border border-slate-100 hover:border-euro-200 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-11 h-11 rounded-xl bg-euro-50 flex items-center justify-center text-euro-600 mb-4 group-hover:bg-euro-600 group-hover:text-white transition-all duration-300">
                  <i className={`fas ${service.icon} text-base`}></i>
                </div>
                <h4 className="heading-font text-[11px] font-bold uppercase tracking-widest text-slate-900 mb-2">{service.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Benefits & Why Choose Us — Dark ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[#030a16]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,168,67,0.06)_0%,transparent_60%)]"></div>

        <div className="relative z-10 py-14 lg:py-18">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-5 gap-10 max-w-6xl mx-auto">
              {/* Benefits — 3 cols */}
              <div className="lg:col-span-3">
                <h4 className="heading-font text-[11px] text-eurogold-400 tracking-[0.5em] uppercase mb-2 font-bold">Key Advantages</h4>
                <h3 className="heading-font text-3xl md:text-4xl font-bold text-white tracking-tight mb-8">
                  Why Get CPR Certified?
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {benefits.map((benefit, index) => (
                    <div
                      key={index}
                     
                     
                      className="flex items-start gap-3 p-4 rounded-xl border border-white/5 bg-white/2 hover:bg-white/4 transition-colors"
                    >
                      <div className="w-8 h-8 rounded-lg bg-eurogold-400/10 flex items-center justify-center shrink-0">
                        <i className={`fas ${benefit.icon} text-eurogold-400 text-xs`}></i>
                      </div>
                      <div>
                        <h5 className="text-white font-bold text-xs uppercase tracking-wide heading-font mb-1">{benefit.title}</h5>
                        <p className="text-white/40 text-xs leading-relaxed">{benefit.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why Eurocert — 2 cols */}
              <div className="lg:col-span-2 p-8 rounded-2xl border border-white/5 bg-white/2 flex flex-col justify-center">
                <h3 className="heading-font text-2xl md:text-3xl font-bold text-white tracking-tight mb-4">
                  Why Eurocert?
                </h3>
                <p className="text-white/45 text-sm leading-relaxed mb-6">
                  Our experienced auditors provide <strong className="text-white/70">end-to-end support</strong> throughout your certification journey — from initial assessment to final CE marking.
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-white/60 text-sm"><CheckIcon /><span>25+ Years of Experience</span></div>
                  <div className="flex items-center gap-2 text-white/60 text-sm"><CheckIcon /><span>100% Compliance Accuracy</span></div>
                  <div className="flex items-center gap-2 text-white/60 text-sm"><CheckIcon /><span>Industry-specific expertise</span></div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl border border-eurogold-400/20 bg-eurogold-400/5 text-center">
                    <span className="heading-font text-eurogold-400 font-bold text-3xl block mb-1 leading-none">25+</span>
                    <span className="text-[9px] font-bold text-white/50 uppercase tracking-[0.2em] heading-font">Years Experience</span>
                  </div>
                  <div className="p-4 rounded-xl border border-eurogold-400/20 bg-eurogold-400/5 text-center">
                    <span className="heading-font text-eurogold-400 font-bold text-3xl block mb-1 leading-none">100%</span>
                    <span className="text-[9px] font-bold text-white/50 uppercase tracking-[0.2em] heading-font">Compliance Accuracy</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Related Services — Light ── */}
      <section className="py-14 lg:py-18 bg-[#f8fafc]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-8">
            <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">Explore More</h4>
            <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Related Certifications
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {relatedServices.map((service, index) => (
              <Link
                key={index}
                href={service.link}
               
               
                className="group relative h-[280px] rounded-2xl overflow-hidden border border-slate-200 hover:border-euro-300 shadow-md hover:shadow-xl transition-all duration-500"
              >
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url('${service.image}')` }} />
                <div className="absolute inset-0 bg-linear-to-t from-[#030a16]/80 via-[#030a16]/20 to-transparent"></div>
                <div className="absolute bottom-5 left-5 right-5 z-20">
                  <h4 className="text-white text-sm heading-font font-bold uppercase tracking-widest mb-1">{service.title}</h4>
                  <span className="text-[9px] font-bold uppercase text-eurogold-400 tracking-[0.2em] heading-font">{service.subtitle}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA — Dark ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[#030a16]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(212,168,67,0.06)_0%,transparent_60%)]"></div>

        <div className="relative z-10 py-14 lg:py-18">
          <div className="container mx-auto px-6 text-center">
            <div className="max-w-2xl mx-auto p-10 sm:p-12 rounded-2xl border border-white/5 bg-white/2">
              <h4 className="heading-font text-[11px] text-eurogold-400 tracking-[0.5em] uppercase mb-3 font-bold">Get Started with CPR Compliance</h4>
              <h2 className="heading-font text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">Ready to certify your construction products?</h2>
              <p className="text-white/45 mb-6 max-w-lg mx-auto text-sm leading-relaxed">
                Get in touch today for a free consultation and compliance roadmap. Our experts are ready to help you achieve CPR compliance and CE certification smoothly and efficiently.
              </p>
              <div className="flex items-center justify-center gap-2 text-white/25 text-[10px] heading-font tracking-widest uppercase mb-6">
                <i className="fas fa-map-marker-alt text-eurogold-400/60"></i>
                <span>Eurocert Inspection Services, Panchkula, Haryana, India</span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center gap-2 heading-font text-[11px] font-bold uppercase tracking-[0.2em] text-[#030a16] bg-eurogold-400 rounded-full px-8 py-3.5 hover:bg-eurogold-300 transition-all shadow-lg shadow-eurogold-400/20"
                >
                  Get Started <i className="fas fa-arrow-right text-[9px]"></i>
                </Link>
                <a
                  href="tel:+917009007527"
                  className="inline-flex items-center justify-center gap-2 heading-font text-[11px] font-bold uppercase tracking-[0.2em] text-white border border-white/15 rounded-full px-8 py-3.5 hover:bg-white/5 transition-all"
                >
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
