'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
const services = [
  {
    icon: 'fa-shield-alt',
    title: 'AI Governance & Policy Framework',
    description: 'Establish clear AI policies, roles, responsibilities, and accountability structures to ensure responsible AI usage across the organization.'
  },
  {
    icon: 'fa-search',
    title: 'Risk Assessment & Impact Analysis',
    description: 'Identify, evaluate, and mitigate risks related to AI systems, including bias, privacy concerns, and unintended consequences.'
  },
  {
    icon: 'fa-database',
    title: 'Data Management & Quality Control',
    description: 'Ensure high-quality, secure, and reliable data used in AI systems, including proper data collection, storage, and processing practices.'
  },
  {
    icon: 'fa-eye',
    title: 'Transparency & Explainability',
    description: 'Implement mechanisms to ensure AI decisions are explainable, traceable, and understandable to stakeholders.'
  },
  {
    icon: 'fa-lock',
    title: 'Security & Privacy Protection',
    description: 'Protect AI systems against cybersecurity threats and ensure compliance with data protection regulations.'
  },
  {
    icon: 'fa-chart-line',
    title: 'Monitoring & Continuous Improvement',
    description: 'Continuously monitor AI system performance and update processes to improve reliability and compliance.'
  }
]

const benefits = [
  { title: 'Responsible AI Implementation', desc: 'Ensure ethical and accountable use of AI technologies within your organization.' },
  { title: 'Regulatory Compliance', desc: 'Align with global AI regulations and frameworks for responsible AI governance.' },
  { title: 'Risk Mitigation', desc: 'Reduce risks related to bias, data misuse, and security vulnerabilities in AI systems.' },
  { title: 'Enhanced Trust & Transparency', desc: 'Build trust with customers, stakeholders, and regulators through transparent AI practices.' },
  { title: 'Competitive Advantage', desc: 'Demonstrate leadership in AI governance and gain a competitive edge in the market.' },
  { title: 'Future-Ready Organization', desc: 'Prepare your organization for evolving AI regulations and technological advancements.' }
]

const relatedServices = [
  { title: 'ISO 27001', subtitle: 'Information Security Management', image: '/m5.png', link: '/management-system/iso-27001' },
  { title: 'ISO 27701', subtitle: 'Privacy Information Management', image: '/m5.png', link: '/management-system/iso-27001' },
  { title: 'ISO 9001', subtitle: 'Quality Management System', image: '/m2.png', link: '/management-system/iso-9001' }
]

export default function ISO42001() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div>
      <TopBar />
      <Navbar />

      {/* Hero - Dark */}
      <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden bg-[#030a16]">
        <div className="absolute inset-0 z-0">
          <img src="/yy.png" className="w-full h-full object-cover opacity-30" alt="ISO 42001 AI Management System" />
          <div className="absolute inset-0 bg-linear-to-b from-[#030a16]/70 via-[#030a16]/40 to-[#030a16]"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center py-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-eurogold-400/30 bg-eurogold-400/5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-eurogold-400 animate-pulse"></span>
            <span className="heading-font text-[10px] text-eurogold-400 tracking-[0.3em] uppercase font-bold">Artificial Intelligence Management System (AIMS)</span>
          </div>
          <h1 className="heading-font text-4xl sm:text-6xl md:text-7xl font-bold text-white mb-3 tracking-tight" style={{ textShadow: '0 0 30px rgba(212,168,67,0.3)' }}>
            ISO 42001 <span className="text-eurogold-400">Certification</span>
          </h1>
          <p className="text-white/50 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            ISO 42001 is the world&apos;s first international standard for managing Artificial Intelligence responsibly. It helps organizations ensure ethical, secure, and transparent use of AI systems.
          </p>
        </div>
      </section>

      {/* Intro - Light */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-10 items-start">
            <div className="lg:col-span-3 space-y-6">
              <div>
                <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">Standard Overview</h4>
                <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                  What is <span className="text-euro-600">ISO 42001?</span>
                </h2>
              </div>
              <p className="text-slate-500 text-[15px] leading-relaxed">
                ISO 42001 is an international standard developed by the International Organization for Standardization for establishing, implementing, maintaining, and continually improving an <strong className="text-slate-700">Artificial Intelligence Management System (AIMS)</strong>.
              </p>
              <p className="text-slate-500 text-[15px] leading-relaxed">
                It provides a structured framework to manage risks and opportunities associated with AI, ensuring responsible development and use of AI technologies. ISO 42001 is applicable to any organization that develops, deploys, or uses AI systems.
              </p>
            </div>
            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden shadow-xl border border-slate-100 h-[320px] md:h-[400px] group">
              <img src="/yy.png" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="ISO 42001 AI Management System" />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/20 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Requirements - Soft BG */}
      <section className="py-14 lg:py-18 bg-[#f8fafc]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-10">
            <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">ISO 42001</h4>
            <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Key <span className="text-euro-600">Requirements</span>
            </h2>
            <p className="text-slate-400 text-sm mt-3 max-w-2xl mx-auto leading-relaxed">Comprehensive AI Governance & Risk Management Areas</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {services.map((s, i) => (
              <div key={i} className="p-6 bg-white rounded-2xl border border-slate-100 hover:border-euro-200 hover:shadow-lg transition-all duration-300 group">
                <div className="w-11 h-11 rounded-xl bg-euro-50 flex items-center justify-center text-euro-600 mb-4 group-hover:bg-euro-600 group-hover:text-white transition-all duration-300">
                  <i className={`fas ${s.icon} text-base`}></i>
                </div>
                <h4 className="heading-font text-[11px] font-bold uppercase tracking-widest text-slate-900 mb-2">{s.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits - Light */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-10">
            <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">Certification Benefits</h4>
            <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Benefits of <span className="text-euro-600">ISO 42001 Certification</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {benefits.map((b, i) => (
              <div key={i} className="flex items-start gap-4 p-5 bg-[#f8fafc] rounded-2xl border border-slate-100 hover:border-euro-200 hover:shadow-lg transition-all duration-300 group">
                <div className="w-10 h-10 rounded-xl bg-euro-50 flex items-center justify-center text-euro-600 shrink-0 group-hover:bg-euro-600 group-hover:text-white transition-all duration-300">
                  <i className="fas fa-check-circle text-sm"></i>
                </div>
                <div>
                  <h4 className="heading-font text-[11px] font-bold uppercase tracking-widest text-slate-900 mb-1">{b.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{b.desc}</p>
                </div>
              </div>
            ))}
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
                <h4 className="heading-font text-[11px] text-eurogold-400 tracking-[0.5em] uppercase mb-2 font-bold">Trusted Certification Partner</h4>
                <h3 className="heading-font text-3xl md:text-4xl font-bold text-white tracking-tight">
                  Why <span className="text-eurogold-400">Eurocert Asia?</span>
                </h3>
              </div>
              <p className="text-white/50 text-center text-lg max-w-3xl mx-auto leading-relaxed mb-10">
                Eurocert Asia provides expert guidance for ISO 42001 certification, helping organizations implement structured AI governance frameworks. Our specialists ensure smooth certification while aligning your AI systems with global best practices and compliance requirements.
              </p>
              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                <div className="p-5 rounded-xl border border-eurogold-400/20 bg-eurogold-400/5 text-center">
                  <span className="heading-font text-eurogold-400 font-bold text-3xl block mb-1 leading-none">25+</span>
                  <span className="text-[9px] font-bold text-white/50 uppercase tracking-[0.2em] heading-font">Years of Industrial Intelligence</span>
                </div>
                <div className="p-5 rounded-xl border border-eurogold-400/20 bg-eurogold-400/5 text-center">
                  <span className="heading-font text-eurogold-400 font-bold text-3xl block mb-1 leading-none">100%</span>
                  <span className="text-[9px] font-bold text-white/50 uppercase tracking-[0.2em] heading-font">Certification Success Rate</span>
                </div>
              </div>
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
              <h4 className="heading-font text-[11px] text-eurogold-400 tracking-[0.5em] uppercase mb-3 font-bold">Get Certified</h4>
              <h2 className="heading-font text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">Start Your ISO 42001 Journey</h2>
              <p className="text-white/45 mb-6 max-w-lg mx-auto text-sm leading-relaxed">Our AI governance and compliance experts are ready to assist you.</p>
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
