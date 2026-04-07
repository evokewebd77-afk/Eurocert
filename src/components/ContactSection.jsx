'use client'

import { useState } from 'react';
import MeetOurExperts from './MeetOurExperts';
import ContactFormBlock from './ContactFormBlock';

/** Pages where the expert strip is less appropriate (legal, auth, etc.) */
const CONTACT_SECTION_HIDE_EXPERTS = new Set([
  'Home Contact Form',
  'PrivacyPolicy',
  'ChildLabourPolicy',
  'ForcedLabourPolicy',
  'QualityPolicy',
  'CodeOfConduct',
  'CTPATLogin',
  'CTPATForgotPassword',
  'CTPATRegister',
]);

function getFaqsBySource(source) {
  const topic = source
    ?.replace('Contact Form - ', '')
    ?.replace(' Contact Form', '')
    ?.replace(/([a-z])([A-Z])/g, '$1 $2')
    ?.trim() || 'this certification';

  return [
    {
      q: `What is the scope of ${topic}?`,
      a: `${topic} covers assessment, compliance validation, and practical implementation guidance based on applicable standards and regulatory requirements.`
    },
    {
      q: `How long does ${topic} usually take?`,
      a: `Timelines depend on your current readiness, documentation status, and audit scope, but we provide a clear roadmap with milestone-based delivery.`
    },
    {
      q: `What documents are required to start?`,
      a: `Typically required items include legal entity details, process documents, internal records, and relevant technical or compliance evidence.`
    },
    {
      q: `Do you provide gap assessment before audit?`,
      a: `Yes. We begin with a structured gap assessment to identify non-conformities early and reduce delays during final audit or verification.`
    },
    {
      q: `Can you support implementation and training?`,
      a: `Yes. We support implementation, team training, corrective action planning, and ongoing advisory until your organization is audit-ready.`
    },
    {
      q: `How can we get a customized quote?`,
      a: `Share your site details, scope, locations, and timelines through the contact form. Our team will send a tailored proposal and next steps.`
    }
  ];
}

export default function ContactSection({ source = 'Contact Form', showFaq = true, showExperts = true }) {
  const [openFaq, setOpenFaq] = useState(null);
  const shouldShowFaq = showFaq && source !== 'Home Contact Form';
  const shouldShowExperts = showExperts && !CONTACT_SECTION_HIDE_EXPERTS.has(source);
  const faqs = getFaqsBySource(source);

  return (
    <section id="contact" className="py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-6">
        {shouldShowExperts && (
          <div className="max-w-6xl mx-auto mb-14">
            <MeetOurExperts variant="embedded" />
          </div>
        )}
        {shouldShowFaq && (
          <div className="max-w-5xl mx-auto mb-12">
            <div className="text-center mb-8">
              <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-2 font-bold">
                Frequently Asked Questions
              </h4>
              <h2 className="heading-font text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                FAQs
              </h2>
            </div>
            <div className="space-y-3">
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
        )}

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left Info */}
          <div className="lg:w-1/3">
            <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-5 font-bold">
              Get a Quote
            </h4>
            <h2 className="heading-font text-4xl font-bold text-slate-900 mb-8 leading-tight">
              Connect with Our Team
            </h2>
            <p className="text-slate-500 mb-8 text-lg leading-relaxed">
              Ready to certify your business? Reach out for a comprehensive consultation today.
            </p>
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-euro-50 flex items-center justify-center text-euro-600 shrink-0 shadow-sm">
                  <i className="fas fa-map-marker-alt text-xl"></i>
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                    Location
                  </div>
                  <div className="text-slate-900 font-bold">Panchkula, Haryana, India</div>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-euro-50 flex items-center justify-center text-euro-600 shrink-0 shadow-sm">
                  <i className="fas fa-phone text-xl"></i>
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                    Phone
                  </div>
                  <div className="text-slate-900 font-bold">+91-7009007527</div>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-euro-50 flex items-center justify-center text-euro-600 shrink-0 shadow-sm">
                  <i className="fas fa-envelope text-xl"></i>
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                    Email
                  </div>
                  <div className="space-y-1">
                    <a href="mailto:kkarvounakis@eurocert.gr" className="block text-slate-900 font-bold hover:text-euro-600 transition-colors break-all">
                      kkarvounakis@eurocert.gr
                    </a>
                    <a href="mailto:info@eurocert.in" className="block text-slate-900 font-bold hover:text-euro-600 transition-colors break-all">
                      info@eurocert.in
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:w-2/3">
            <ContactFormBlock source={source} compact={false} />
          </div>
        </div>
      </div>
    </section>
  );
}
