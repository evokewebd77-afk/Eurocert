'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
const implementationSteps = [
  { step: '01', title: 'Build an ISMS Team', desc: 'Create a cross-functional team including IT, HR, Security, and Management.' },
  { step: '02', title: 'Identify and Classify Assets', desc: 'List all assets (Information, Hardware, Software, People, Facilities), assign ownership, and define value/impact.' },
  { step: '03', title: 'Define Risk Assessment Methodology', desc: 'Choose a structured approach to identify and evaluate information security risks.' },
  { step: '04', title: 'Conduct Risk Assessment', desc: 'Analyze threats, vulnerabilities, and potential impacts for each asset.' },
  { step: '05', title: 'Select and Implement Controls', desc: 'Choose controls from ISO 27002 and implement them based on risk priorities.' },
  { step: '06', title: 'Internal Audit', desc: 'Evaluate compliance and effectiveness of the implemented ISMS.' },
  { step: '07', title: 'Management Review', desc: 'Top management reviews performance, outcomes, and improvement actions.' },
  { step: '08', title: 'Continuous Improvement', desc: 'Update controls and processes regularly based on monitoring and audit findings.' }
]

const certificationSteps = [
  { step: '01', title: 'Pre-Assessment', desc: 'Initial gap analysis by the certification body.' },
  { step: '02', title: 'Documentation Review', desc: 'Evaluation of ISMS documents such as policies, procedures, and records.' },
  { step: '03', title: 'Gap Identification', desc: 'Non-conformities are identified and corrective actions are planned.' },
  { step: '04', title: 'Certification Audit', desc: 'Complete audit of implementation and effectiveness of the ISMS.' },
  { step: '05', title: 'Certification Issued', desc: 'If compliant, ISO 27001 certificate is granted.' }
]

const benefits = [
  'Identify and manage security risks effectively',
  'Build customer trust and confidence',
  'Ensure data confidentiality, integrity, and availability',
  'Gain a competitive advantage in the market',
  'Improve internal processes and accountability',
  'Meet legal, regulatory, and contractual requirements',
  'Strengthen business continuity and resilience'
]

const requiredDocs = [
  'Company license and legal documents',
  'Organizational structure',
  'Information security policies',
  'Procedures and work instructions',
  'Risk assessment reports',
  'Statement of Applicability (SoA)',
  'Records and logs'
]

const controls = [
  { icon: 'fa-file-alt', title: 'Information Security Policies' },
  { icon: 'fa-key', title: 'Access Control (Physical & Logical)' },
  { icon: 'fa-lock', title: 'Cryptography' },
  { icon: 'fa-cogs', title: 'Operations Security' },
  { icon: 'fa-network-wired', title: 'Communication Security' },
  { icon: 'fa-exclamation-triangle', title: 'Incident Management' },
  { icon: 'fa-handshake', title: 'Supplier Security' },
  { icon: 'fa-sync-alt', title: 'Business Continuity Management' },
  { icon: 'fa-boxes', title: 'Asset Management (Ownership & Classification)' }
]

const costHeads = [
  { icon: 'fa-graduation-cap', title: 'Training Costs', desc: 'Typically around 20%' },
  { icon: 'fa-tools', title: 'Control Implementation Costs', desc: 'Typically around 40%' },
  { icon: 'fa-chart-line', title: 'Monitoring & Maintenance Costs', desc: 'Typically around 15-20%' },
  { icon: 'fa-certificate', title: 'Certification Costs', desc: 'Typically around 20-25%' }
]

const relatedStandards = [
  'ISO 27000 – Vocabulary',
  'ISO 27001 – Requirements',
  'ISO 27002 – Controls',
  'ISO 27017 – Cloud Security',
  'ISO 27018 – Privacy'
]

const relatedServices = [
  { title: 'ISO 27017', subtitle: 'Cloud Security', image: '/m14.png', link: '/management-system/iso-27017' },
  { title: 'ISO 27018', subtitle: 'Cloud Privacy', image: '/m15.png', link: '/management-system/iso-27018' },
  { title: 'ISO 42001', subtitle: 'AI Management System', image: '/yy.png', link: '/management-system/iso-42001' }
]

export default function ISO27001() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div>
      <TopBar />
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden bg-[#030a16]">
        <div className="absolute inset-0 z-0">
          <img src="/m5.png" className="w-full h-full object-cover opacity-30" alt="ISO 27001 ISMS" />
          <div className="absolute inset-0 bg-linear-to-b from-[#030a16]/70 via-[#030a16]/40 to-[#030a16]"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center py-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-eurogold-400/30 bg-eurogold-400/5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-eurogold-400 animate-pulse"></span>
            <span className="heading-font text-[10px] text-eurogold-400 tracking-[0.3em] uppercase font-bold">Information Security Management System (ISMS)</span>
          </div>
          <h1 className="heading-font text-4xl sm:text-6xl md:text-7xl font-bold text-white mb-3 tracking-tight" style={{ textShadow: '0 0 30px rgba(212,168,67,0.3)' }}>
            ISO 27001 <span className="text-eurogold-400">Certification</span>
          </h1>
          <p className="text-white/50 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Internationally recognized framework for protecting sensitive business information through a risk-based, continuously improving ISMS.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-10 items-start">
            <div className="lg:col-span-3 space-y-6">
              <div>
                <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">Standard Overview</h4>
                <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                  What is <span className="text-euro-600">ISO 27001?</span>
                </h2>
              </div>
              <p className="text-slate-500 text-[15px] leading-relaxed">
                International Organization for Standardization ISO 27001 is an internationally recognized standard for managing information security. It provides a structured framework for protecting sensitive company information through a risk-based approach.
              </p>
              <p className="text-slate-500 text-[15px] leading-relaxed">
                The standard is built on the <strong className="text-slate-700">Plan-Do-Check-Act (PDCA)</strong> model, ensuring continuous improvement of your Information Security Management System (ISMS). It applies to all organizations, regardless of size, industry, or complexity.
              </p>
            </div>
            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden shadow-xl border border-slate-100 h-[320px] md:h-[400px] group">
              <img src="/m5.png" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="ISO 27001 PDCA lifecycle" />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/20 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-14 lg:py-18 bg-[#f8fafc]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-10">
            <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">Benefits</h4>
            <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Benefits of Implementing <span className="text-euro-600">ISO 27001</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {benefits.map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-slate-100 hover:border-euro-200 hover:shadow-lg transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-euro-50 flex items-center justify-center text-euro-600 shrink-0">
                  <i className="fas fa-check-circle text-sm"></i>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PDCA */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">PDCA Model</h4>
              <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">ISO 27001 Implementation Lifecycle</h2>
            </div>
            <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-md mb-6">
              <img src="/27001-a.png" className="w-full h-auto" alt="ISO 27001 PDCA cycle" />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                ['Plan', 'Design and establish ISMS'],
                ['Do', 'Implement and operate controls'],
                ['Check', 'Monitor and audit performance'],
                ['Act', 'Improve and optimize the system']
              ].map(([title, desc], i) => (
                <div key={i} className="p-4 rounded-xl bg-[#f8fafc] border border-slate-100">
                  <h4 className="heading-font text-[11px] font-bold uppercase tracking-widest text-slate-900 mb-1">{title}</h4>
                  <p className="text-slate-500 text-sm">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-14 lg:py-18 bg-[#f8fafc]">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 items-start">
            <div>
              <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">Implementation</h4>
              <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-5">Steps to Implement ISO 27001</h2>
              <div className="space-y-3">
                {implementationSteps.map((item, i) => (
                  <div key={i} className="flex gap-3 p-4 bg-white rounded-2xl border border-slate-100">
                    <div className="w-10 h-10 rounded-xl bg-euro-600 flex items-center justify-center shrink-0">
                      <span className="heading-font text-white font-bold text-xs">{item.step}</span>
                    </div>
                    <div>
                      <h4 className="heading-font text-[11px] font-bold uppercase tracking-widest text-slate-900 mb-1">{item.title}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-md">
              <img src="/27001-b.png" className="w-full h-auto" alt="ISO 27001 implementation steps" />
            </div>
          </div>
        </div>
      </section>

      {/* Certification Process */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">Certification Journey</h4>
              <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">ISO 27001 Certification Process</h2>
            </div>
            <div className="space-y-4">
              {certificationSteps.map((item, i) => (
                <div key={i} className="flex gap-4 p-5 bg-[#f8fafc] rounded-2xl border border-slate-100">
                  <div className="w-12 h-12 rounded-xl bg-euro-600 flex items-center justify-center shrink-0">
                    <span className="heading-font text-white font-bold text-sm">{item.step}</span>
                  </div>
                  <div>
                    <h4 className="heading-font text-[11px] font-bold uppercase tracking-widest text-slate-900 mb-1">{item.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Docs + Controls + SoA */}
      <section className="py-14 lg:py-18 bg-[#f8fafc]">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="p-6 bg-white rounded-2xl border border-slate-100">
              <h4 className="heading-font text-[11px] text-euro-600 font-bold uppercase tracking-widest mb-3">Required Documentation for ISMS</h4>
              <ul className="space-y-2">
                {requiredDocs.map((d, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-500 text-sm">
                    <i className="fas fa-check text-euro-600 text-[10px] mt-1"></i>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 bg-white rounded-2xl border border-slate-100 lg:col-span-2">
              <h4 className="heading-font text-[11px] text-euro-600 font-bold uppercase tracking-widest mb-3">Information Security Controls (ISO 27002)</h4>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-3">
                {controls.map((c, i) => (
                  <div key={i} className="p-3 bg-[#f8fafc] rounded-xl border border-slate-100">
                    <div className="w-8 h-8 rounded-lg bg-euro-50 flex items-center justify-center text-euro-600 mb-2">
                      <i className={`fas ${c.icon} text-xs`}></i>
                    </div>
                    <p className="heading-font text-[10px] font-bold uppercase tracking-widest text-slate-900">{c.title}</p>
                  </div>
                ))}
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Not all controls are mandatory. Controls are selected based on risk assessment.
              </p>
            </div>
          </div>
          <div className="max-w-6xl mx-auto mt-6 grid lg:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-euro-100 bg-euro-50/40">
              <h4 className="heading-font text-[11px] text-euro-600 font-bold uppercase tracking-widest mb-2">Statement of Applicability (SoA)</h4>
              <p className="text-slate-500 text-sm leading-relaxed mb-2">The SoA defines selected controls, justification for inclusion/exclusion, and implementation status.</p>
              <p className="text-slate-500 text-sm leading-relaxed">It is a key document for ISO 27001 certification.</p>
            </div>
            <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
              <img src="/27001-d.png" className="w-full h-auto" alt="Asset and ISMS reference visual" />
            </div>
          </div>
        </div>
      </section>

      {/* Cost + Time + Validity */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-8 items-start">
            <div className="lg:col-span-3">
              <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">Investment</h4>
              <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-5">Cost of ISO 27001 Certification</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {costHeads.map((c, i) => (
                  <div key={i} className="p-5 bg-[#f8fafc] rounded-2xl border border-slate-100">
                    <div className="w-10 h-10 rounded-xl bg-euro-600 text-white flex items-center justify-center mb-3">
                      <i className={`fas ${c.icon} text-sm`}></i>
                    </div>
                    <h4 className="heading-font text-[11px] font-bold uppercase tracking-widest text-slate-900 mb-1">{c.title}</h4>
                    <p className="text-slate-500 text-sm">{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-2 space-y-4">
              <div className="p-6 rounded-2xl border border-slate-100 bg-[#f8fafc]">
                <h4 className="heading-font text-[11px] font-bold uppercase tracking-widest text-slate-900 mb-2">Time Required</h4>
                <p className="text-slate-500 text-sm leading-relaxed">ISO 27001 implementation typically takes <strong className="text-slate-700">30 days to 6 months</strong>, depending on organization size, existing practices, and team expertise.</p>
              </div>
              <div className="p-6 rounded-2xl border border-eurogold-400/20 bg-eurogold-400/5">
                <h4 className="heading-font text-[11px] font-bold uppercase tracking-widest text-slate-900 mb-2">Certificate Validity</h4>
                <p className="text-slate-500 text-sm leading-relaxed mb-2">ISO 27001 certificate is valid for <strong className="text-slate-700">3 years</strong> with annual surveillance audits.</p>
              </div>
              <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
                <img src="/27001-c.png" className="w-full h-auto" alt="ISO 27001 cost breakdown" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Importance + Family Standards */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[#030a16]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,168,67,0.06)_0%,transparent_60%)]"></div>
        <div className="relative z-10 py-14 lg:py-18">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8">
              <div>
                <h4 className="heading-font text-[11px] text-eurogold-400 tracking-[0.5em] uppercase mb-2 font-bold">Why ISO 27001 is Important</h4>
                <div className="space-y-2">
                  {[
                    'Protects sensitive business data',
                    'Reduces risk of cyber threats',
                    'Enhances brand reputation',
                    'Ensures compliance with global standards',
                    'Improves operational efficiency',
                    'Increases business opportunities'
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-xl border border-white/5 bg-white/2">
                      <i className="fas fa-check text-eurogold-400 text-[10px] mt-1"></i>
                      <p className="text-white/60 text-sm">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-7 rounded-2xl border border-white/10 bg-white/2">
                <h4 className="heading-font text-[11px] text-eurogold-400 font-bold uppercase tracking-widest mb-4">Related ISO 27000 Family Standards</h4>
                <ul className="space-y-2.5">
                  {relatedStandards.map((s, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-white/65 text-sm">
                      <i className="fas fa-chevron-right text-eurogold-400 text-[9px] mt-1"></i>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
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

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[#030a16]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(212,168,67,0.06)_0%,transparent_60%)]"></div>
        <div className="relative z-10 py-14 lg:py-18">
          <div className="container mx-auto px-6 text-center">
            <div className="max-w-2xl mx-auto p-10 sm:p-12 rounded-2xl border border-white/5 bg-white/2">
              <h4 className="heading-font text-[11px] text-eurogold-400 tracking-[0.5em] uppercase mb-3 font-bold">Key Takeaway</h4>
              <h2 className="heading-font text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">ISO 27001 is a Continuous Security Framework</h2>
              <p className="text-white/45 mb-6 max-w-lg mx-auto text-sm leading-relaxed">
                It helps organizations safeguard data, build trust, and stay compliant in an increasingly digital world.
              </p>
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
